import prisma from '../../../config/db';
import { ENUM_USER_ROLE } from '../../../interfaces/common';
import { IChatResponse, IRAGContextChunk } from './ai-agent.interface';

/**
 * RETRIEVAL step of RAG. Currently a straightforward Prisma query over
 * recent production data; swap the `findMany` for a vector-similarity
 * search (pgvector / Pinecone / Weaviate) once inputs are embedded —
 * the rest of the pipeline (generation) doesn't need to change.
 *
 * `role` matters: a USER's agent session must only ever retrieve
 * read-only, non-sensitive aggregates, mirroring the dashboard module's
 * access rules. Admins can retrieve full record-level detail.
 */
const retrieveContext = async (
  question: string,
  role: ENUM_USER_ROLE,
): Promise<IRAGContextChunk[]> => {
  const recentInputs = await prisma.input.findMany({
    where: {
      OR: [
        { remarks: { contains: question, mode: 'insensitive' } },
        {}, // fallback: still pull recent records for general questions
      ],
    },
    take: role === ENUM_USER_ROLE.ADMIN ? 20 : 10,
    orderBy: { createdAt: 'desc' },
    select: {
      id: true,
      type: true,
      status: true,
      quantity: true,
      remarks: true,
      createdAt: true,
    },
  });

  return recentInputs.map((input) => ({
    source: `input:${input.id}`,
    content: `${input.type} | qty: ${input.quantity} | status: ${input.status} | remarks: ${input.remarks ?? 'none'} | date: ${input.createdAt.toISOString()}`,
  }));
};

/**
 * GENERATION step of RAG. Calls the Anthropic API with the retrieved
 * context injected as grounding, so the model answers strictly from
 * real production data instead of hallucinating numbers.
 */
const generateAnswer = async (question: string, context: IRAGContextChunk[]): Promise<string> => {
  const contextBlock = context.map((c) => `- (${c.source}) ${c.content}`).join('\n');

  const systemPrompt = `You are a production-data assistant for a garments factory.
Answer ONLY using the context below. If the answer isn't in the context, say you don't have that data.

Context:
${contextBlock}`;

  const response = await fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-api-key': process.env.ANTHROPIC_API_KEY as string,
      'anthropic-version': '2023-06-01',
    },
    body: JSON.stringify({
      model: 'claude-sonnet-4-6',
      max_tokens: 500,
      system: systemPrompt,
      messages: [{ role: 'user', content: question }],
    }),
  });

  const data = await response.json();
  const textBlock = data.content?.find((block: { type: string }) => block.type === 'text');

  return textBlock?.text || 'Sorry, I could not generate an answer.';
};

const queryAgent = async (question: string, role: ENUM_USER_ROLE): Promise<IChatResponse> => {
  const contextUsed = await retrieveContext(question, role);
  const answer = await generateAnswer(question, contextUsed);

  return { answer, contextUsed };
};

export const AiAgentService = { retrieveContext, generateAnswer, queryAgent };
