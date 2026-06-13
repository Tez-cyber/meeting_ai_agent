
import { Mastra } from '@mastra/core/mastra';
import { PinoLogger } from '@mastra/loggers';
import { LibSQLStore } from '@mastra/libsql';
import { meetingAssistant } from './agents/meeting-agent';
import { registerApiRoute } from '@mastra/core/server';
import { bot } from '../chat';


export const mastra = new Mastra({
  server: {
    cors: {
      origin: ['https://df8c8zfg-4111.uks1.devtunnels.ms'],
      credentials: true,
    },
    apiRoutes: [
      registerApiRoute("/webhooks/slack", {
        method: "POST",
        handler: async (c) => {
          return bot.webhooks.slack(c.req.raw);
        },
      }),
    ]
  },
  agents: { meetingAssistant },
  storage: new LibSQLStore({
    id: "mastra-storage",
    url: "file:./mastra.db"
  }),
  logger: new PinoLogger({
    name: "Mastra",
    level: "info"
  })
})
// export const mastra = new Mastra({
//   workflows: { weatherWorkflow },
//   agents: { weatherAgent },
//   scorers: { toolCallAppropriatenessScorer, completenessScorer, translationScorer },
//   storage: new MastraCompositeStore({
//     id: 'composite-storage',
//     default: new LibSQLStore({
//       id: "mastra-storage",
//       url: "file:./mastra.db",
//     }),
//     domains: {
//       observability: await new DuckDBStore().getStore('observability'),
//     }
//   }),
//   logger: new PinoLogger({
//     name: 'Mastra',
//     level: 'info',
//   }),
//   observability: new Observability({
//     configs: {
//       default: {
//         serviceName: 'mastra',
//         exporters: [
//           new MastraStorageExporter(), // Persists observability events to Mastra Storage
//           new MastraPlatformExporter(), // Sends observability events to Mastra Platform (if MASTRA_PLATFORM_ACCESS_TOKEN is set)
//         ],
//         spanOutputProcessors: [
//           new SensitiveDataFilter(), // Redacts sensitive data like passwords, tokens, keys
//         ],
//       },
//     },
//   }),
// });
