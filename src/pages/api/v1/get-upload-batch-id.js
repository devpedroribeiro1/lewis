import { v4 as uuid } from "uuid";

export default function GetUploadBatchId(req, res) {
  const id = uuid();
  res.status(200).json({ batchId: id });
}
