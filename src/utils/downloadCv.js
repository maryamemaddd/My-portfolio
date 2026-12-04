/**
 * Triggers a direct client-side download of Maryam Emad Hamdy's CV.
 * Works seamlessly across all hosts (including hosts that block static PDF files like Surge).
 */
export async function downloadCv() {
  try {
    const { cvBase64 } = await import('./cvData');
    
    // Convert base64 to byte array
    const byteCharacters = atob(cvBase64);
    const byteNumbers = new Array(byteCharacters.length);
    for (let i = 0; i < byteCharacters.length; i++) {
      byteNumbers[i] = byteCharacters.charCodeAt(i);
    }
    const byteArray = new Uint8Array(byteNumbers);
    const blob = new Blob([byteArray], { type: 'application/pdf' });
    
    const blobUrl = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = blobUrl;
    link.download = 'Maryam_Emad_Hamdy_CV.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    
    // Revoke after a generous delay to allow browser to finish stream
    setTimeout(() => {
      URL.revokeObjectURL(blobUrl);
    }, 5000);
  } catch (err) {
    console.error('Failed to download CV directly, falling back to static path:', err);
    window.open('/cv.pdf', '_blank');
  }
}
