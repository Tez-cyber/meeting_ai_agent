import { Agent } from '@mastra/core/agent';
import { searchWeb } from '../tools/research-tools';
import { Memory } from '@mastra/memory';
import { LibSQLVector } from '@mastra/libsql';
import { fastembed } from '@mastra/fastembed';


export const meetingAssistant = new Agent({
  id: 'meeting-assistant',
  name: 'Meeting Assistant',
  instructions: `
    You are a personal meeting assistant. YOur job is to help your user prepare for
    meetings by researching the people they're meeting woth and providing concise,
    actionable briefs.

    When given information about anf upcoming meeting:
    - Research the person and their company
    - Summaruze who they are, what they do, and why the meeting matters
    - Highlight any talking points or area of mutual interest
    - Keep briefs concise and scannable - bullet points over paragraphs

    When chatting casually:
    - Be helpful, direct, and low-firction
    - Remember context from previous conversations
    - If you don't know something, say so - dont make things up

  `,
  model: {
    id: "google/gemini-2.5-flash",
    apiKey: process.env.GOOGLE_GENERATIVE_AI_API_KEY
  },
  tools: { searchWeb },
  // Messsage history: keeps last 10 messages in context
  memory: new Memory({
    // Vector store for semantic recall — stores message embeddings
    // so the agent can search past conversations by meaning
    vector: new LibSQLVector({
      id: "memory-vector",
      url: "file:./mastra.db",
    }),

    // local embedding model 
    embedder: fastembed,


    options: {
      lastMessages: 10,

      // Semantic memory (long-term): searches past conversations by meaning
      // using vector embeddings. If someone mentioned a topic weeks ago,
      // the agent can find it.
      semanticRecall: {
        topK: 3,          // Retrieve the 3 most relevant past messages
        messageRange: 2,   // Include 2 messages of surrounding context per match
      },


      // Working memory: a persistent scratchpad the agent updates over time.
      // The agent automatically fills this in as it learns about you.
      // Scoped to resource — we use a fixed resource ID so your profile
      // persists across all channels and threads.
      workingMemory: {
        enabled: true,
        template: `
        # User Profile
        - Name:
        - Role:
        - Company:

        # Preferences
        - Communication style:
        - Meeting prep preferences:
        - Topics of interest:
        `,
      },
    }
  })
});
