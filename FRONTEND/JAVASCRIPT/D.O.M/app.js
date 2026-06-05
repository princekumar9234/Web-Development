let smallimg = document.getElementsByClassName("oldImg");

// for (let i = 0; i < smallimg.length; i++) {
//   console.dir(smallimg[i]);
// }
for (let i = 0; i < smallimg.length; i++) {
  smallimg[i].src = "photo/spiderman_img.png";
  console.log(`value of image no. $(i) is changed.`);
}
