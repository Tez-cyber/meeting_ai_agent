import { Agent } from '@mastra/core/agent';
import { searchWeb } from '../tools/research-tools';
import { Memory } from '@mastra/memory';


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
  model: 'google/gemini-2.5-flash',
  tools: { searchWeb },
  // Messsage history: keeps last 10 messages in context
  memory: new Memory({
    options: {
      lastMessages: 10
    }
  })
});
