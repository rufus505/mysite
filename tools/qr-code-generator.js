(() => {
  const $ = (id) => document.getElementById(id);
  const translations = {
    ja: {
      title:"QR Code Generator",intro:"URLや文章からQRコードを作成。デザインを自由にカスタマイズできます。",
      contentTitle:"内容",contentDesc:"QRコードにしたいURLまたは文章を入力してください。",inputLabel:"URL / テキスト",inputPlaceholder:"https://example.com",inputHint:"最大2,500文字",
      designTitle:"デザイン",designDesc:"形や色を組み合わせて、自分好みに調整できます。",dotStyle:"ドットの形",cornerStyle:"角の形",foreground:"前景色",background:"背景色",fillStyle:"塗り方",solid:"単色",gradient:"グラデーション",gradientEnd:"グラデーション終点",gradientAngle:"角度",size:"出力サイズ",errorLevel:"誤り訂正レベル",errorHelp:"高いほど一部が隠れたり汚れたりしても読み取りやすくなりますが、QRコードは複雑になります。",
      previewTitle:"プレビュー",live:"LIVE",placeholder:"内容を入力すると\nここにQRコードが表示されます",previewNote:"ダウンロード前に、実際の端末で読み取れることを確認してください。",reset:"設定をリセット",privacy:"入力した内容はこのブラウザ内で処理され、当サイトのサーバーには送信されません。",backHome:"ホームへ戻る",empty:"URLまたは文章を入力してください。",tooLong:"入力内容が長すぎます。2,500文字以内にしてください。",libraryError:"QRコード生成ライブラリを読み込めませんでした。ページを再読み込みしてください。"
    },
    en: {
      title:"QR Code Generator",intro:"Create QR codes from URLs or text, then customize their appearance.",
      contentTitle:"Content",contentDesc:"Enter the URL or text you want to encode.",inputLabel:"URL / Text",inputPlaceholder:"https://example.com",inputHint:"Up to 2,500 characters",
      designTitle:"Design",designDesc:"Customize the shape and colors to make it your own.",dotStyle:"Dot shape",cornerStyle:"Corner shape",foreground:"Foreground",background:"Background",fillStyle:"Fill style",solid:"Solid",gradient:"Gradient",gradientEnd:"Gradient end",gradientAngle:"Angle",size:"Export size",errorLevel:"Error correction",errorHelp:"Higher levels improve recovery when part of the code is obscured, but make the pattern denser.",
      previewTitle:"Preview",live:"LIVE",placeholder:"Enter content to\nsee your QR code here",previewNote:"Test the QR code with a real device before sharing or printing it.",reset:"Reset settings",privacy:"Your input is processed in this browser and is never sent to our server.",backHome:"Back to home",empty:"Enter a URL or some text to generate a QR code.",tooLong:"The input is too long. Please keep it under 2,500 characters.",libraryError:"The QR code library could not be loaded. Please reload the page."
    }
  };
  let language = "ja";
  try { language = localStorage.getItem("language") === "en" ? "en" : "ja"; } catch (_) {}
  let qr = null;
  let timer = null;
  const ids = ["qrText","dotStyle","cornerStyle","foreground","background","fillStyle","gradientEnd","gradientAngle","qrSize","errorLevel"];
  const value = (id) => $(id).value;
  const setError = (message) => { $("qrError").textContent = message; $("qrError").hidden = !message; };
  const colorLabel = (id) => { $(id+"Value").textContent = value(id).toUpperCase(); };
  function applyLanguage(lang) {
    language = lang;
    const dict = translations[lang];
    document.documentElement.lang = lang;
    document.querySelectorAll("[data-i18n]").forEach((node) => {
      const key = node.dataset.i18n;
      if (dict[key]) node.textContent = dict[key];
    });
    document.querySelectorAll("[data-i18n-placeholder]").forEach((node) => {
      const key = node.dataset.i18nPlaceholder;
      if (dict[key]) node.placeholder = dict[key];
    });
    const placeholder = $("qrPreview").querySelector(".qr-placeholder");
    if (placeholder) placeholder.textContent = dict.placeholder;
  }
  function options() {
    const size = Number(value("qrSize"));
    const dots = { type:value("dotStyle"), color:value("foreground") };
    if (value("fillStyle") === "gradient") {
      dots.gradient = { type:"linear", rotation:Number(value("gradientAngle")) * Math.PI / 180, colorStops:[
        { offset:0, color:value("foreground") }, { offset:1, color:value("gradientEnd") }
      ]};
      delete dots.color;
    }
    return {
      width:size,height:size,type:"canvas",data:value("qrText"),margin:12,qrOptions:{errorCorrectionLevel:value("errorLevel"),mode:"Byte"},
      dotsOptions:dots,
      cornersSquareOptions:{type:value("cornerStyle"),color:value("foreground")},
      cornersDotOptions:{type:value("cornerStyle")==="square"?"square":"dot",color:value("foreground")},
      backgroundOptions:{color:value("background")}
    };
  }
  function render() {
    const text = value("qrText").trim();
    $("charCount").textContent = value("qrText").length.toLocaleString() + " / 2500";
    $("sizeValue").textContent = value("qrSize") + " px";
    colorLabel("foreground"); colorLabel("background");
    $("gradientFields").hidden = value("fillStyle") !== "gradient";
    if (!text) {
      qr = null;
      $("qrPreview").innerHTML = '<div class="qr-placeholder"></div>';
      $("qrPreview").querySelector(".qr-placeholder").textContent = translations[language].placeholder;
      $("downloadPng").disabled = true; $("downloadSvg").disabled = true;
      setError("");
      return;
    }
    if (text.length > 2500) { setError(translations[language].tooLong); return; }
    if (typeof window.QRCodeStyling !== "function") { setError(translations[language].libraryError); return; }
    try {
      if (!qr) {
        $("qrPreview").innerHTML = "";
        qr = new QRCodeStyling(options());
        qr.append($("qrPreview"));
      } else qr.update(options());
      $("downloadPng").disabled = false; $("downloadSvg").disabled = false;
      setError("");
    } catch (error) {
      setError(translations[language].tooLong);
      $("downloadPng").disabled = true; $("downloadSvg").disabled = true;
    }
  }
  function reset() {
    $("qrText").value = "";
    $("dotStyle").value = "rounded"; $("cornerStyle").value = "extra-rounded";
    $("foreground").value = "#142238"; $("background").value = "#ffffff";
    $("fillStyle").value = "solid"; $("gradientEnd").value = "#4285f4";
    $("gradientAngle").value = "90"; $("qrSize").value = "512"; $("errorLevel").value = "H";
    render();
  }
  ids.forEach((id) => {
    $(id).addEventListener(id === "qrText" ? "input" : "input", () => {
      clearTimeout(timer);
      timer = setTimeout(render, id === "qrText" ? 120 : 0);
    });
    $(id).addEventListener("change", render);
  });
  async function downloadQr(extension) {
    const button = extension === "png" ? $("downloadPng") : $("downloadSvg");
    const status = $("downloadStatus");
    if (!qr || button.disabled) return;
    const originalLabel = button.innerHTML;
    button.disabled = true;
    $("downloadPng").disabled = true;
    $("downloadSvg").disabled = true;
    status.textContent = language === "en" ? "Preparing your file…" : "ファイルを準備しています…";
    try {
      // Generate a Blob directly, then trigger a browser download. This is more
      // reliable across Safari and Chromium than the library's built-in downloader.
      const blob = await qr.getRawData(extension);
      if (!(blob instanceof Blob) || blob.size === 0) throw new Error("Empty QR export");
      const objectUrl = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = objectUrl;
      link.download = "qr-code." + extension;
      link.style.display = "none";
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.setTimeout(() => URL.revokeObjectURL(objectUrl), 30000);
      status.textContent = language === "en" ? "Download started: qr-code." + extension : "ダウンロードを開始しました：qr-code." + extension;
    } catch (error) {
      console.error("QR export failed:", error);
      status.textContent = language === "en"
        ? "Could not export the file. Please try again or check your browser's download settings."
        : "ファイルを保存できませんでした。もう一度試すか、ブラウザのダウンロード設定を確認してください。";
    } finally {
      $("downloadPng").disabled = false;
      $("downloadSvg").disabled = false;
      button.innerHTML = originalLabel;
    }
  }
  $("downloadPng").addEventListener("click", () => downloadQr("png"));
  $("downloadSvg").addEventListener("click", () => downloadQr("svg"));
  $("resetQr").addEventListener("click", reset);
  document.querySelectorAll("[data-language-choice]").forEach((button) => button.addEventListener("click", () => {
    applyLanguage(button.dataset.languageChoice);
    render();
  }));
  applyLanguage(language);
  render();
})();
