let img; 
let threshold = 40;
let sortParam = 'lightness'; // 'brightness', 'saturation', 'lightness', 'hue', 'red', 'green', 'blue'
let sortOrientation = 'x' //'x' or 'y' or 'both'

function preload() {
  img = loadImage("./assets/1.JPG");
}

function setup() {
  img.resize(300, 0);
  createCanvas(img.width, img.height);
  img.loadPixels();
  background(0,0,0,0);

  if (sortOrientation == 'x') {
    for (let x = 0; x< img.width; x++) {
      sortColumn(x);
    }
  } else if (sortOrientation == 'y') {
    for (let y = 0; y< img.height; y++) {
       sortRow(y);
    } 
  } else if (sortOrientation == 'both') {
      for (let x = 0; x< img.width; x++) {
        sortColumn(x);
      }
      for (let y = 0; y< img.height; y++) {
       sortRow(y);
    } 
  }
  
  img.updatePixels(); 
  image(img, 0, 0);
}

function sortColumn(x) {
  let y=0;
  while (y < img.height) {
    while (y < img.height) {
      let index = (x + y*img.width) * 4;
      let r = img.pixels[index + 0];
      let g = img.pixels[index + 1];
      let b = img.pixels[index + 2];
      let bn = brightness(color(r, g, b));
      let sat = saturation(color(r, g, b));
      let hVal = hue(color(r, g, b));
      let lght = lightness(color(r, g, b));
      let rVal = red(color(r, g, b));
      let gVal = green(color(r, g, b));
      let bVal = blue(color(r, g, b));
      let colorParamSelection = colorParamSelect(sortParam,bn, sat, hVal,lght,rVal,gVal,bVal)

      if (colorParamSelection > threshold) {
        break;
      }

      y++; 
    }
    let startY = y; 

    while (y < img.height) {
      let index = (x + y*img.width) * 4;
      let r = img.pixels[index + 0];
      let g = img.pixels[index + 1];
      let b = img.pixels[index + 2];
      let bn = brightness(color(r, g, b));
      let sat = saturation(color(r, g, b));
      let hVal = hue(color(r, g, b));
      let lght = lightness(color(r, g, b));
      let rVal = red(color(r, g, b));
      let gVal = green(color(r, g, b));
      let bVal = blue(color(r, g, b));
      let colorParamSelection = colorParamSelect(sortParam,bn, sat, hVal,lght,rVal,gVal,bVal)

      if (colorParamSelection <= threshold) {
        break;
      }
      y++; 
    }
    let endY = y-1;
  
    if (endY > startY) {
      let sortingPixels = [];
      for (let i=startY; i<=endY; i++) {
        let index = (x + i*img.width) * 4;
        let r = img.pixels[index + 0];
        let g = img.pixels[index + 1];
        let b = img.pixels[index + 2];
        sortingPixels.push(color(r, g, b));
      }

      sortArraySelect(sortingPixels,sortParam)

      for (let i=startY; i<=endY; i++) {
        let index = (x + i*img.width) * 4;
        let c = sortingPixels[i - startY];
        img.pixels[index + 0] = red(c);
        img.pixels[index + 1] = green(c);
        img.pixels[index + 2] = blue(c);
        img.pixels[index + 3] = 255;
      }
    }
    y++;
  }
}

function sortRow(y) {
  let x=0;
  while (x < img.width) {
    while (x < img.width) {
      let index = (x + y*img.width) * 4;
      let r = img.pixels[index + 0];
      let g = img.pixels[index + 1];
      let b = img.pixels[index + 2];
      let bn = brightness(color(r, g, b));
      let sat = saturation(color(r, g, b));
      let hVal = hue(color(r, g, b));
      let lght = lightness(color(r, g, b));
      let rVal = red(color(r, g, b));
      let gVal = green(color(r, g, b));
      let bVal = blue(color(r, g, b));
      let colorParamSelection = colorParamSelect(sortParam,bn, sat, hVal,lght,rVal,gVal,bVal)
      
      if (colorParamSelection > threshold) {
        break;
      }

      x++; 
    }
    let startX = x; 

    while (x < img.width) {
      let index = (x + y*img.width) * 4;
      let r = img.pixels[index + 0];
      let g = img.pixels[index + 1];
      let b = img.pixels[index + 2];
      let bn = brightness(color(r, g, b));
      let sat = saturation(color(r, g, b));
      let hVal = hue(color(r, g, b));
      let lght = lightness(color(r, g, b));
      let rVal = red(color(r, g, b));
      let gVal = green(color(r, g, b));
      let bVal = blue(color(r, g, b));
      let colorParamSelection = colorParamSelect(sortParam,bn, sat, hVal,lght,rVal,gVal,bVal)
      
      if (colorParamSelection <= threshold) {
        break;
      }
      x++; 
    }
    let endX = x-1;
  
    if (endX > startX) {
      let sortingPixels = [];
      for (let i=startX; i<=endX; i++) {
        let index = (i + y*img.width) * 4;
        let r = img.pixels[index + 0];
        let g = img.pixels[index + 1];
        let b = img.pixels[index + 2];
        sortingPixels.push(color(r, g, b));
      }

      sortArraySelect(sortingPixels,sortParam)

      for (let i=startX; i<=endX; i++) {
        let index = (i + y*img.width) * 4;
        let c = sortingPixels[i - startX];
        img.pixels[index + 0] = red(c);
        img.pixels[index + 1] = green(c);
        img.pixels[index + 2] = blue(c);
        img.pixels[index + 3] = 255;
      }
    }
    x++;
  }
}

function colorParamSelect(option, a, b, c, d, e, f, g){
  switch(option) {
  case 'brightness':
    return a
  case 'saturation':
    return b
  case 'lightness':
    return c
  case 'hue':
    return d
  case 'red':
    return e
  case 'green':
    return f
  case 'blue':
    return g
  default:
    return a
  }
}


function sortArraySelect(array, option) {
  switch (option) {
  case 'brightness':
    return array.sort((a,b) => brightness(a) - brightness(b))
  case 'saturation':
    return array.sort((a,b) => saturation(a) - saturation(b))
  case 'light':
    return array.sort((a,b) => lightness(a) - lightness(b))
  case 'hue':
    return array.sort((a,b) => hue(a) - hue(b))
  case 'red':
    return array.sort((a,b) => red(a) - red(b))
  case 'green':
    return array.sort((a,b) => green(a) - green(b))
  case 'blue':
    return array.sort((a,b) => blue(a) - blue(b))
  default:
    array.sort((a,b) => brightness(a) - brightness(b))
  }
}

function keyPressed() {
  if (keyCode === ENTER) {
    saveCanvas('pretty-art', 'png');
  }
}