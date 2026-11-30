const message = `Sayang, aku mau bilang makasi banyaak, karena sampai hari ini kamu masih mau berjuang, masih mau membujuk aku, masih mau memperbaiki semuanya, bahkan setelah beberapa terakhir kemarin aku marah besar.
Aku minta maaf kalau kemarahanku kemarin terlalu besar, kalau kata kata ku menyakitkan, atau cara ku meluapkan kecewa justru membuat kamu sayang ikut terluka. Aku harap kamu mengerti situasi kemaren membuatku tersisihkan, membuat aku kalah. Sakit sekali ketika aku merasa kamu lebih mengutamakan event itu daripada perasaanku.

Terlepas dari semua itu, aku bersyukur kamu memilih tidak menyerah tentang aku, dan hubungan kita. Makasiii sayang sudah meyakinkan aku kembali, selalu mencari cara untuk membuat kita kembali baik baik saja. MAAF sayang untuk bagian dari diri aku yang membuatmu kesulitan. Makasih sudah memilih untuk bertahan sayang❤️

Aku cuma pengen kamu tau, rasa sayangku ga akan pernah berubah. I love you till the End, All.
❤️❤️❤️❤️❤️❤️❤️❤️
❤️❤️❤️❤️❤️❤️❤️❤️`;

function showLetter() {
  document.getElementById("introText").style.opacity = 0;
  document.querySelector(".btn").style.display = "none";

  setTimeout(() => {
    const letterBox = document.getElementById("letterBox");
    const typedText = document.getElementById("typedText");

    letterBox.style.display = "block";
    letterBox.style.height = "auto";
    typedText.textContent = "";

    let i = 0;

    function typeWriter() {
      if (i < message.length) {
        typedText.textContent += message.charAt(i);
        i++;

        setTimeout(typeWriter, 30);
      }
    }

    typeWriter();
  }, 600);
}
