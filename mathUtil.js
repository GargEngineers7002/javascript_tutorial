export const PI = 3.14159;

export function getCircumference(radius) {
  return PI * 2 * radius;
}

export function getArea(radius) {
  return PI * radius * radius;
}

export function getVolume(radius) {
  return (4 / 3) * PI * radius * radius * radius;
}
