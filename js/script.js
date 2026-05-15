// js/script.js

import { getWasteInfo } from './recommendation.js';
const URL = "./models";

// ====== DOM ======
const webcamElement = document.getElementById("webcam");
const cameraContainer = document.getElementById("cameraContainer");
const backendText = document.getElementById("backendText");

const resultName = document.getElementById("resultName");
const resultConfidence = document.getElementById("resultConfidence");
const categoryText = document.getElementById("categoryText");
const instructionText = document.getElementById("instructionText");

let model;
let webcam;
let maxPredictions;

// ====== KHỞI ĐỘNG ======
async function init() {

  try {

    backendText.innerText = "Đang tải AI...";

    const modelURL = "./models/model.json";
    const metadataURL = "./models/metadata.json";

    model = await tmImage.load(modelURL, metadataURL);

    maxPredictions = model.getTotalClasses();

    backendText.innerText = "Đang mở camera...";

    webcam = new tmImage.Webcam(400, 400, true);

    await webcam.setup();
    await webcam.play();

    // render video ra màn hình
    cameraContainer.appendChild(webcam.webcam);

    backendText.innerText = "AI đang hoạt động";

    window.requestAnimationFrame(loop);

  } catch (error) {

    console.error(error);

    backendText.innerText = "Không thể tải model AI";
  }
}

// ====== LOOP CAMERA ======
async function loop() {
  webcam.update();

  await predict();

  window.requestAnimationFrame(loop);
}

// ====== NHẬN DIỆN ======
async function predict() {

  const prediction = await model.predict(webcam.canvas);

  // Tìm kết quả có xác suất cao nhất
  let highestPrediction = prediction[0];

  for (let i = 1; i < prediction.length; i++) {

    if (
      prediction[i].probability >
      highestPrediction.probability
    ) {
      highestPrediction = prediction[i];
    }
  }

  const className = highestPrediction.className.toLowerCase();

  const confidence = (
    highestPrediction.probability * 100
  ).toFixed(1);

  // ====== THÔNG TIN RÁC ======
  const wasteInfo = getWasteInfo(className);

  // ====== HIỂN THỊ ======
  resultName.innerText = className.toUpperCase();

  resultConfidence.innerText = `${confidence}%`;

  categoryText.innerHTML = `
    <div>
      <strong>Loại:</strong> ${wasteInfo.category}
    </div>

    <div>
      <strong>Tái chế:</strong>
      ${wasteInfo.recyclable ? 'Có thể tái chế ♻️' : 'Không tái chế ❌'}
    </div>

    <div>
      <strong>Màu thùng:</strong>
      <span style="color:${wasteInfo.binColor}; font-weight:bold;">
        ${wasteInfo.binColor.toUpperCase()}
      </span>
    </div>
  `;

  // ====== ĐỀ XUẤT PHÂN LOẠI & THU GOM ======
  instructionText.innerHTML = generateSuggestion(
    className,
    wasteInfo
  );
}

// ====== GỢI Ý XỬ LÝ RÁC ======
function generateSuggestion(className, wasteInfo) {

  let suggestion = `
    <div>
      <strong>Hướng dẫn:</strong><br>
      ${wasteInfo.instruction}
    </div>
    <br>
  `;

  // Đề xuất riêng theo từng loại rác
  switch (className) {

    case "plastic":
      suggestion += `
        ♻️ Rửa sạch chai/lọ nhựa trước khi bỏ.<br>
        📦 Ép dẹp để tiết kiệm diện tích.<br>
        🚛 Thu gom vào khu tái chế nhựa.
      `;
      break;

    case "glass":
      suggestion += `
        🍾 Tách riêng chai thủy tinh bị vỡ.<br>
        ⚠️ Không trộn với rác hữu cơ.<br>
        🚛 Thu gom tại điểm tái chế thủy tinh.
      `;
      break;

    case "metal":
      suggestion += `
        🥫 Làm sạch lon kim loại.<br>
        ♻️ Có thể tái chế nhiều lần.<br>
        🚛 Thu gom riêng để bán phế liệu.
      `;
      break;

    case "food":
      suggestion += `
        🍌 Có thể dùng để ủ phân compost.<br>
        🚫 Không trộn với pin hoặc nhựa.<br>
        🌱 Thu gom hằng ngày để tránh mùi.
      `;
      break;

    case "paper":
      suggestion += `
        📄 Giữ giấy khô và sạch.<br>
        ♻️ Có thể tái chế thành giấy mới.<br>
        🚛 Buộc gọn trước khi thu gom.
      `;
      break;

    case "battery":
      suggestion += `
        ⚠️ Chứa chất độc hại.<br>
        🔋 Không bỏ chung với rác sinh hoạt.<br>
        🏢 Mang đến điểm thu hồi pin chuyên dụng.
      `;
      break;

    default:
      suggestion += `
        ❓ Không xác định được loại rác.<br>
        📦 Hãy kiểm tra lại hoặc phân loại thủ công.
      `;
  }

  return suggestion;
}

// ====== CHẠY APP ======
init();