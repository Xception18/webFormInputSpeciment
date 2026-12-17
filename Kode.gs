function doPost(e){
  return ceksheet(e);
}

function doGet(e){
  return ceksheet(e);
}

function ceksheet(e){
  var ss = SpreadsheetApp.getActive();
  var sh = ss.getSheetByName(e.parameter.SH);


  
  //CREATE
 if (e.parameter.func == "Create"){
    var tgl = e.parameter.TGL;
    var waktu = e.parameter.WAKTU;
    var lokasi = e.parameter.LOKASI;
    var suhu = e.parameter.SUHU;
    var mutu =e. parameter.MUTU;
    var nfafa = e.parameter.NFAFA || "NFA";
    var mutuFinal = mutu + " " + nfafa;
    var pek =e. parameter.PEK;
    var bu =e. parameter.BU;
    var kod =e. parameter.KOD;
    var nik =e.parameter.NIK;
    var kode = e.parameter.KODE;
    var sts = e.parameter.STATUS;
    var tujuh = e.parameter.TUJUH;
    var dualapan = e.parameter.DUALAPAN;
    var empatbelas = e.parameter.EMPATBELAS;
    var data = false;
    var lr = sh.getLastRow();
    for(var i=1;i<=lr;i++){
      var data_nik = sh.getRange(i,1).getValue();
      if(data_nik==nik){
        data=true;
      }
    }    
    if (data) {
      var result = "error";
    }else{
   
      var rowData = sh.appendRow([tgl,waktu,lokasi,suhu,mutuFinal,pek,bu,kod,nik,kode,sts,,,tujuh,dualapan,empatbelas,]);
      var result ="Catatan Berhasil Disimpan!";
    }
    return ContentService.createTextOutput(result).setMimeType(ContentService.MimeType.TEXT);
  }


    //Read
   if (e.parameter.func == "View") {
    var rg=sh.getDataRange().getDisplayValues();
     var data="";
     for(var row=1;row<rg.length;++row){
       data +=rg[row].join(',')+'\n';
     }
    return ContentService.createTextOutput(data).setMimeType(ContentService.MimeType.TEXT);
  }


    // Fungsi DELETE berdasarkan Unique Code
  if (e.parameter.func === "Delete") {
    var kode = e.parameter.KODE; // Mendapatkan kode unik dari parameter

    if (!kode) {
      return ContentService.createTextOutput("Kode unik tidak diberikan").setMimeType(ContentService.MimeType.TEXT);
    }

    var lr = sh.getLastRow(); // Mendapatkan baris terakhir di sheet
    var dataFound = false; // Penanda jika data ditemukan

    // Iterasi dari baris terakhir untuk mencari Unique Code
    for (var i = lr; i >= 1; i--) {
      var data_kode = sheet.getRange(i, 10).getValue(); // Kolom ke-10 berisi Unique Code (ubah sesuai kebutuhan)
      if (data_kode === kode) {
        sheet.deleteRow(i); // Menghapus baris jika kode cocok
        dataFound = true; // Tandai bahwa data ditemukan
        break;
      }
    }

    if (dataFound) {
      return ContentService.createTextOutput("Data dengan Unique Code: " + kode + " berhasil dihapus").setMimeType(ContentService.MimeType.TEXT);
    } else {
      return ContentService.createTextOutput("Data dengan Unique Code: " + kode + " tidak ditemukan").setMimeType(ContentService.MimeType.TEXT);
    }
  }

  // Jika fungsi tidak dikenali
  return ContentService.createTextOutput("Fungsi tidak dikenali").setMimeType(ContentService.MimeType.TEXT);
}
