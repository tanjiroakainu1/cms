/** Shared file helpers for EduPortal uploads (localStorage demo). */

export const MAX_UPLOAD_BYTES = 2.5 * 1024 * 1024

export const FILE_ACCEPT =
  '.pdf,.doc,.docx,.txt,.ppt,.pptx,application/pdf,image/*'

export function readFileAsDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = () => resolve(String(reader.result))
    reader.onerror = () => reject(new Error('Could not read file.'))
    reader.readAsDataURL(file)
  })
}

export function validateUpload(file: File): string | null {
  if (file.size > MAX_UPLOAD_BYTES) {
    return 'File is too large. Please choose a file under 2.5 MB for this demo.'
  }
  return null
}

/** Tiny seeded “PDF-like” text attachment so View works out of the box */
export const SAMPLE_TEACHER_ATTACHMENT = {
  teacherFileName: 'Lab-Report-3-Rubric.txt',
  teacherFileMime: 'text/plain',
  teacherFileData:
    'data:text/plain;charset=utf-8,' +
    encodeURIComponent(
      'EduPortal — Lab Report 3 Rubric\n\n1. Hypothesis (20)\n2. Method (20)\n3. Results (30)\n4. Discussion (30)\n\nAttached by teacher for students to download before submitting.',
    ),
}
