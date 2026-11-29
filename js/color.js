// перевод rgb в hex
export function rgbToHex(r, g, b) {
  const n1 = Number(r);
  const n2 = Number(g);
  const n3 = Number(b);

  if (Number.isNaN(n1) || Number.isNaN(n2) || Number.isNaN(n3)) {
    return null;
  }
  if (n1 < 0 || n1 > 255 || n2 < 0 || n2 > 255 || n3 < 0 || n3 > 255) {
    return null;
  }

  function part(num) {
    let s = num.toString(16);
    if (s.length === 1) {
      s = '0' + s;
    }
    return s;
  }

  return '#' + part(n1) + part(n2) + part(n3);
}

// перевод hex в rgb
export function hexToRgb(hex) {
  let value = hex.trim().toLowerCase();
  if (value.charAt(0) === '#') {
    value = value.slice(1);
  }

  if (value.length === 3) {
    value = value[0] + value[0] + value[1] + value[1] + value[2] + value[2];
  }

  if (value.length !== 6) {
    return null;
  }

  const r = parseInt(value.slice(0, 2), 16);
  const g = parseInt(value.slice(2, 4), 16);
  const b = parseInt(value.slice(4, 6), 16);

  if (Number.isNaN(r) || Number.isNaN(g) || Number.isNaN(b)) {
    return null;
  }

  return { r, g, b };
}