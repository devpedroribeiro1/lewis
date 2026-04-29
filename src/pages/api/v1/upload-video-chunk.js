import axios from "axios";
import multer from "multer";
import { createRouter } from "next-connect";
import fs from "node:fs";

export const config = {
  api: {
    bodyParser: false,
  },
};

const multerStorage = multer.memoryStorage();
const upload = multer({ storage: multerStorage });

const router = createRouter();

router.use(upload.single("videoChunk"));
router.post(async (req, res) => {
  const videoFolderPath = `./uploads/${req.body.assetName}`;
  const videoPath = `./uploads/${req.body.assetName}/source.mp4`;

  if (!fs.existsSync(videoFolderPath)) {
    fs.mkdirSync(videoFolderPath, { recursive: true });
  }

  fs.open(videoPath, "a", (err, fd) => {
    if (err) {
      throw err;
    } else {
      console.log(fd);
      fs.write(fd, req.file.buffer, (err, bytes) => {
        if (err) {
          throw err;
        } else {
          console.log(bytes + " bytes written");
        }
      });
    }
  });

  return res.status(200).json({ message: "All ok." });
});

export async function getStaticProps() {
  const test = await axios.get("./get-upload-batch-id");
  return { props: { test } };
}

export default router.handler();
