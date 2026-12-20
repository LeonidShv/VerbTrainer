// import { GoogleGenAI } from '@google/genai';
// import * as fs from 'node:fs';
// import * as path from 'node:path';
// import { fileURLToPath } from 'node:url';
import {verbsA1} from '../../shared/constants/verbsA1.ts';

// const __dirname = path.dirname(fileURLToPath(import.meta.url));
// const outputDir = path.join(__dirname, 'result');

// async function main(words) {
//    const client = new GoogleGenAI({ httpOptions: { apiVersion: 'v1beta' } });

//    fs.mkdirSync(outputDir, { recursive: true });

//    for (const word of words) {
//       const text = word.trim();

//       if (!text) continue;

//       const interaction = await client.interactions.create({
//          model: 'gemini-3.8-flash-tts',
//          input: [{
//             type: 'user_input',
//             content: [{
//                type: 'text',
//                text,
//             }],
//          }],
//          response_format: { type: 'audio' },
//          generation_config: {
//             speech_config: [
//                { voice: 'Kore' },
//             ],
//          },
//       });

//       if (interaction.output_audio?.data) {
//     //     const fileName =  text.toLowerCase().split(' ').join('');
//   const fileName = text.toLowerCase().replace(/\s+/g, '_');
//          const audioBuffer = Buffer.from(interaction.output_audio.data, 'base64');

//          fs.writeFileSync(path.join(outputDir, fileName), audioBuffer);

//          console.log(`Audio saved: ${fileName}`);
//       }
//    }
// }
// const verbs = verbsA1.map(({ perfect }) => perfect);


// console.time('start main execution');
// await main(verbs.slice(0, 5));
// console.timeEnd('end main execution');


// import { GoogleGenAI } from '@google/genai';
// import * as fs from 'node:fs';
// import * as path from 'node:path';
// import { fileURLToPath } from 'node:url';
// import { verbsA1 } from '../../shared/constants/verbsA1.ts';

// const __dirname = path.dirname(fileURLToPath(import.meta.url));
// const outputDir = path.join(__dirname, 'result');

// async function main(words) {
//   const client = new GoogleGenAI({
//     httpOptions: { apiVersion: 'v1beta' },
//   });

//   fs.mkdirSync(outputDir, { recursive: true });

//   for (const word of words) {
//     const text = word.trim();

//     if (!text) continue;

//     try {
//       const interaction = await client.interactions.create({
//         model: 'gemini-3.8-flash-lite-tts',
//         input: [{
//           type: 'user_input',
//           content: [{
//             type: 'text',
//             text,
//           }],
//         }],
//         response_format: { type: 'audio' },
//         generation_config: {
//           speech_config: [
//             { voice: 'Kore' },
//           ],
//         },
//       });

//       const audio = interaction.output_audio;

//       if (!audio?.data) {
//         console.warn(`No audio generated: ${text}`);
//         continue;
//       }

//       const fileName = text.toLowerCase().replace(/\s+/g, '_');
//       const audioBuffer = Buffer.from(audio.data, 'base64');

//       fs.writeFileSync(
//         path.join(outputDir, `${fileName}.wav`),
//         audioBuffer,
//       );

//       console.log(`Audio saved: ${fileName}.wav`);
//     } catch (error) {
//       console.error(`Failed: ${text}`, error);
//     }
//   }
// }

const verbs = verbsA1.map(({ perfect }) => perfect);

// // await main(verbs.slice(0, 2));

// async function generateBatches() {
//   const batchSize = 5;
//   const delay = 60_000;

//   for (let a = 13; a < verbs.length; a += batchSize) {
//     const b = Math.min(a + batchSize, verbs.length);

//     console.log(`Generating words ${a + 1}-${b} of ${verbs.length}`);

//     await main(verbs.slice(a, b));

//     if (b < verbs.length) {
//       console.log('Waiting 1 minute...');
//       await new Promise(resolve => setTimeout(resolve, delay));
//     }
//   }

//   console.log('All audio files generated!');
// }

// await generateBatches();


console.log(verbs.slice(12).join('\n'))

