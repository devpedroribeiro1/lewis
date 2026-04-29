import { createRouter } from "next-connect";
// import multer from "multer";

const router = createRouter();
// const multerStorage = multer.memoryStorage();
// const upload = multer({ storage: multerStorage }).single("videoChunk");

const chunksBatches = [];

function pushChunksBatches(fileName, batchId) {
  const chunksBatchObject = {
    batchId,
    fileName,
    chunksBatch: [],
  };
  chunksBatches.push(chunksBatchObject);
  return chunksBatches.indexOf(chunksBatchObject);
}

// {
//   videoChunk,
//   batchIndex,
// }

/* 
1 : verificar se existe um objeto no array com esse batchId
2a: se existir a gente dá um push com o videoChunk e batchIndex no chunksBatch do respectivo objeto dentro array
2b: se não existir a gente dá um roda um pushChunksBatches e já adiciona o chunk dentro do chunksBatch do novo objeto
*/

// router.post("/uploadvideochunk", (req) => {
//   upload((req) => {
//     const { videoChunk, batchId, batchIndex, chunksAmount, fileName } =
//       req.body;
//     const chunkObject = {
//       videoChunk,
//       batchIndex,
//     };
//     let thereIsSavedChunksBatch = false;
//     let chunksBatchIndex;

//     chunksBatches.forEach((chunksBatch, index) => {
//       if (chunksBatch.batchId == batchId) {
//         thereIsSavedChunksBatch = true;
//         chunksBatchIndex = index;
//       }
//     });

//     if (!thereIsSavedChunksBatch) {
//       chunksBatchIndex = pushChunksBatches(fileName, batchId);
//     }
//     chunksBatches[chunksBatchIndex]?.chunksBatch.push(chunkObject);
//   });
// });

// router.post("/api/v1/save-video", (req) => {
//   console.log("log do middleware");
//   console.log(req.body);
// });

export function middleware(request, event) {
  return router.run(request, event);
}
