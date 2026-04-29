import styles from "@/styles/Home.module.css";
import axios from "axios";
import { useState } from "react";

export default function Index() {
  async function uploadValition(file) {
    const validationRequest = await axios.post("/api/v1/check-asset-name", {
      assetName,
    });
    const isAssetNameValid = validationRequest.data.valid;
    const isAssetNameAvailable = validationRequest.data.available;

    if (!isAssetNameValid) {
      throw new Error("You must specify a name for your asset.");
    }
    if (!isAssetNameAvailable) {
      throw new Error("This asset name has been already used.");
    }

    if (!file) {
      throw new Error("You must upload a file.");
    }
    if (!file.name.toLowerCase().includes(".mp4")) {
      throw new Error("Your file must be a mp4 file.");
    }
  }

  async function uploadFile() {
    const file = document.getElementById("videoUploadInput")?.files[0];

    await uploadValition(file);

    const response = await axios.get("/api/v1/get-upload-batch-id");
    const batchId = response.data.batchId;

    const chunkSize = 512 * 1024;
    const chunksAmount = Math.ceil(file.size / chunkSize);
    const chunks = getChunks(file, chunkSize);
    console.log("chunks length: " + chunks.length);

    let batchIndex = 1;

    for (const chunk of chunks) {
      const requestOptions = {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      };
      const requestBody = new FormData();

      requestBody.append("batchId", batchId);
      requestBody.append("fileName", file.name);
      requestBody.append("batchIndex", batchIndex);
      requestBody.append("chunksAmount", chunksAmount);
      requestBody.append("videoChunk", chunk);
      requestBody.append("assetName", assetName);

      await axios.post(
        "/api/v1/upload-video-chunk",
        requestBody,
        requestOptions,
      );

      console.log(`Request number ${batchIndex}`);

      batchIndex++;
    }
  }

  async function handleUpload() {
    const uploadButton = document.getElementById("uploadButton");
    try {
      uploadButton.disabled = true;
      setErrorLabel("");
      await uploadFile();
    } catch (e) {
      setErrorLabel(e.message);
    } finally {
      uploadButton.disabled = false;
    }
  }

  function getChunks(file, chunkSize) {
    // chunkSize is the size in bytes of the file. For example: if the file is 10MB, the chunkSize must be 10 * 1024 * 1024
    let currentStartPoint = 0;
    const endPoint = file.size;
    const chunks = [];
    while (currentStartPoint < endPoint) {
      const newStartPoint = currentStartPoint + chunkSize;
      const chunk = file.slice(currentStartPoint, newStartPoint);
      chunks.push(chunk);
      currentStartPoint = newStartPoint;
    }
    return chunks;
  }

  const [assetName, setAssetName] = useState("");
  const [errorLabel, setErrorLabel] = useState("");

  return (
    <>
      <div className={styles.page}>
        <h1>Welcome to Lewis 0.1</h1>
        <div className={styles.inputsBox}>
          <div id={styles.uploadInputDiv}>
            <input
              type="file"
              accept=".mp4"
              id="videoUploadInput"
              name="video"
              className={styles.input}
            />
          </div>
          <div>
            <label>Asset name*</label>
            <input
              value={assetName}
              onChange={(e) => setAssetName(e.target.value)}
              className={styles.input}
            />
          </div>
          <div>
            <button
              onClick={handleUpload}
              disabled={assetName == null || assetName.trim() == ""}
              id="uploadButton"
              className={styles.button}
            >
              Upload
            </button>
          </div>
          <div>
            <p id={styles.errorLabel}>{errorLabel}</p>
          </div>
        </div>
      </div>
    </>
  );
}
