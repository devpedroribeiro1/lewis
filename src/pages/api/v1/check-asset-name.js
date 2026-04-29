import fs from "node:fs";

export default async function CheckAssetName(req, res) {
  let valid = false;
  if (req.body?.assetName != null && req.body?.assetName != "") {
    valid = true;
  }

  let available = false;
  try {
    await fs.promises.access("./uploads/" + req.body?.assetName);
  } catch (e) {
    available = true;
  }

  res.status(200).json({ valid, available });
}
