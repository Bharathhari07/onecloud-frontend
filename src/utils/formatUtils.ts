// builds a two-letter avatar placeholder from a person's full name
// (e.g. "Ananya Sharma" -> "AS") - no photo files or image API used
// anywhere in this project
export function getInitials(fullName: string): string {
  const parts = fullName.trim().split(" ");

  if (parts.length === 1) {
    return parts[0].charAt(0).toUpperCase();
  }

  return (parts[0].charAt(0) + parts[parts.length - 1].charAt(0)).toUpperCase();
}