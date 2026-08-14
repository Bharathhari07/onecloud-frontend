// checks that the Employee ID field holds only digits - a whole positive
// number, nothing else (no letters, decimals, minus signs, or blank values)
export function isValidEmployeeId(value: string): boolean {
  return /^\d+$/.test(value);
}

// checks that the name only contains letters and spaces (e.g. "Ananya Sharma")
export function isValidName(value: string): boolean {
  return /^[A-Za-z ]+$/.test(value);
}

// checks the email username part - letters and numbers, with single
// dots/underscores/hyphens allowed only between them (so "bharath.hari" is
// fine, but ".bharath", "bharath.", and "bharath..hari" are not). the "@"
// symbol isn't allowed here since a company domain gets appended after it
export function isValidEmailUser(value: string): boolean {
  return /^[A-Za-z0-9]+([._-][A-Za-z0-9]+)*$/.test(value);
}