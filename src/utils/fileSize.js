export const MAX_UPLOAD_SIZE = 1024 * 1024;

export function isFileTooLarge(file) {
  if (file.size > MAX_UPLOAD_SIZE) {
    alert("The file is too large. Maximum allowed size: 1 MB.");
    return true;
  }
  return false;
}
