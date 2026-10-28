class HelperFunction {
  static generate_unique_id_from_time() {
    let date = new Date();
    let year = date.getFullYear();
    let month = date.getMonth() + 1;
    let day = date.getDay();
    let hours = date.getHours();
    let minutes = date.getMinutes();
    let seconds = date.getSeconds();
    let milliseconds = date.getMilliseconds();
    return `${year}${month}${day}${hours}${minutes}${seconds}${milliseconds}`;
  }

  static Ucase(str) {
    return str.charAt(0).toUpperCase() + str.slice(1);
  }

  static removeUselessWhiteSpace(str) {
    return str.trim().replaceAll(/\s+/g, " ");
  }

  rand(min, max) {
    return Math.floor(Math.random() * (max - min)) + min;
  }

  static rand(min, max) {
    return Math.floor(Math.random() * (max - min)) + min;
  }

  static add_days(date, days) {
    var result = new Date(date);
    result.setDate(result.getDate() + days);
    return result;
  }

  static add_hours(date, hours) {
    date.setHours(date.getHours() + hours);

    return date;
  }

  static validEmail(email) {
    return /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/.test(email);
  }

  static get_extension(file_name) {
    let file = file_name.split(".");
    return file[file.length - 1];
  }

  static get_file_name(file_name) {
    let file = file_name.split(".");
    return file[0];
  }

  static valid_phone(phone) {
    let regex =
      /^(\+\d{1,3}\s?)?((\(\d{3}\)\s?)|\d{3}(\s|-?))(\d{3}(\s|-?))(\d{4})(\s?(([E|e]xt[:|.|]?)|x|X)(\s?\d+))?$/;
    return regex.test(phone);
  }

  static toRadians(degrees) {
    return (degrees * Math.PI) / 180;
  }

  static generate4DigitsCode() {
    let numbers = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9];
    let code = "";
    for (let i = 0; i <= 3; i++) {
      let index = this.rand(0, numbers.length - 1);
      let digit = numbers[index];
      code += `${digit}`;
    }
    return code;
  }

  static replace_space_with_underscore(str) {
    str = str.trim().replaceAll(/\s+/g, "_");
    return str.trim().replaceAll(/\/+/g, "_");
  }

  static sleep(ms) {
    return new Promise((resolve) => setTimeout(resolve, ms));
  }

  static printWebPage(pdfName) {
    const { jsPDF } = window.jspdf;
    let facture = document.querySelector(".containerFacture");
    html2canvas(facture, {
      useCors: true,
      allowTaint: false,
      scale: 2,
      windowWidth: facture.scrollWidth,
      windowHeight: facture.scrollHeight,
    }).then((canvas) => {
      const imgData = canvas.toDataURL("image/png");
      const pdf = new jsPDF("p", "mm", "a4");

      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = pdf.internal.pageSize.getHeight();

      const imgProps = pdf.getImageProperties(imgData);
      const imgWidth = pdfWidth * 2;
      const imgHeight = (imgProps.height * 2 * pdfWidth) / imgProps.width;

      let heightLeft = imgHeight;
      let position = 0;

      pdf.addImage(imgData, "PNG", -100, position, imgWidth, imgHeight);
      heightLeft -= pdfHeight;

      while (heightLeft > 0) {
        position -= pdfHeight;
        pdf.addPage();
        pdf.addImage(imgData, "PNG", -100, position + 20, imgWidth, imgHeight);
        heightLeft -= pdfHeight;
      }
      pdf.save("#1 - Azeumo Romeo.pdf");
    });
  }

  static async exportDivToPDF() {
    const { jsPDF } = window.jspdf;
    
    let   element = document.querySelector(".containerFacture");
    

    if (!element) {
      throw new Error("Element not found.");
    }

    const canvas = await html2canvas(element, {
      scale: 4, // Lower resolution = smaller PDF
      useCORS: true,
      logging: false,
      backgroundColor: "#ffffff",
    });

    const imgData = canvas.toDataURL("image/jpeg", 0.45);

    const pdf = new jsPDF({
      orientation: "p",
      unit: "mm",
      format: "a4",
      compress: true,
    });

    const pageWidth = pdf.internal.pageSize.getWidth();
    const pageHeight = pdf.internal.pageSize.getHeight();

    const imgWidth = pageWidth;
    const imgHeight = (canvas.height * imgWidth) / canvas.width;

    let heightLeft = imgHeight;
    let position = 0;

    pdf.addImage(
      imgData,
      "JPEG",
      0,
      position,
      imgWidth,
      imgHeight,
      undefined,
      "FAST",
    );

    heightLeft -= pageHeight;

    while (heightLeft > 0) {
      position -= pageHeight;
      pdf.addPage();

      pdf.addImage(
        imgData,
        "JPEG",
        0,
        position,
        imgWidth,
        imgHeight,
        undefined,
        "FAST",
      );

      heightLeft -= pageHeight;
    }

    let client = localStorage.getItem("client");
    let numeroSerie = localStorage.getItem("numeroSerie");
    let fileName = `#${numeroSerie} - Facture - ${client}.pdf`;

    pdf.save(fileName);
  }

  static exportImage() {
    let numeroSerie = localStorage.getItem("numeroSerie");
    let client = localStorage.getItem("client");
    const { jsPDF } = window.jspdf;
    let facture = document.querySelector(".containerFacture");
    html2canvas(facture, {
      useCors: true,
      allowTaint: false,
      scale: 8,
      width: facture.offsetWidth,
      height: facture.scrollHeight,
      windowWidth: document.documentElement.scrollWidth,
      windowHeight: facture.scrollHeight,
    }).then((canvas) => {
      const imgData = canvas.toDataURL("image/jpeg");
      // const link = document.createElement("a");
      // document.body.appendChild(link);
      // link.href = imgData;
      // link.download = `#${numeroSerie} - Facture - ${client}.jpeg`;
      // link.click();

      let fileName = `#${numeroSerie} - Facture - ${client}`;
      this.dataURLToPDF(imgData, fileName, facture.offsetHeight);

      //JSPDF test
      // const {jsPDF} = window.jspdf;
      // const pdf = new jsPDF({
      //   orientation :"p",
      //   unit : "px",
      //   format :"a4"
      // })
      // pdf.addImage(imgData,"PNG",20,20,400,530);
      // pdf.save(`#${numeroSerie} - Facture - ${client}.pdf`)
    });
  }

  static async dataURLToPDF(dataURL, fileName, imageHeight) {
    const { jsPDF } = window.jspdf;

    // Create PDF (A4 portrait, mm units)
    //const pdf = new jsPDF("p", "mm", "a4");
    let pdfHeight = parseInt(imageHeight) * (25.9 / 96) - 40;
    if (window.innerWidth <= 1000) {
      pdfHeight += window.innerHeight / 4;
    }

    const pdf = new jsPDF({
      orientation: "portrait",
      unit: "px",
      format: [210, pdfHeight],
    });

    const pageWidth = pdf.internal.pageSize.getWidth();
    const pageHeight = pdf.internal.pageSize.getHeight();

    // Set margins (same left/right)
    const marginX = 12; // mm (you can change)
    const usableWidth = pageWidth - marginX * 2;

    // Load the image
    const img = new Image();
    img.src = dataURL;
    await img.decode();

    const imgWidthPx = img.width;
    const imgHeightPx = img.height;

    // Scale image keeping aspect ratio
    const ratio = imgHeightPx / imgWidthPx;
    const imgWidthMm = usableWidth;
    const imgHeightMm = imgWidthMm * ratio;

    // Draw image across multiple pages if necessary
    let remainingHeight = imgHeightMm;
    let positionY = 0;

    while (remainingHeight > 0) {
      const renderHeight = Math.min(remainingHeight, pageHeight);

      pdf.addImage(
        dataURL,
        "PNG",
        marginX,
        0,
        imgWidthMm,
        imgHeightMm,
        undefined,
        "FAST",
        0,
        positionY, // crop Y offset (from full image)
      );

      remainingHeight -= pageHeight;
      positionY += pageHeight;
    }

    pdf.save(fileName + ".pdf");
  }

  static sleep(ms) {
    return new Promise((resolve) => setTimeout(resolve, ms));
  }

  static async show_negative_message(message) {
    let info = document.querySelector("#negative");
    let msg = document.querySelector("#negative #content");
    msg.innerHTML = message;
    info.classList.add("info_visible");
    await this.sleep(4000);
    info.classList.remove("info_visible");
  }

  static formatNumWithWhiteSpace(n) {
    const s = String(n);
    const [intPart, fracPart] = s.split(".");
    const intWithSpace = intPart.replace(/\B(?=(\d{3})+(?!\d))/g, " ");
    return fracPart ? `${intWithSpace}.${fracPart}` : intWithSpace;
  }
}
