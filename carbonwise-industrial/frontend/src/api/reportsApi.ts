import apiClient from './client';

export const downloadPDFReport = async (): Promise<void> => {
  const response = await apiClient.get('/reports/pdf', {
    responseType: 'blob',
  });
  
  const blob = new Blob([response.data], { type: 'application/pdf' });
  const url = window.URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.setAttribute('download', 'CarbonWise_Sustainability_Report.pdf');
  document.body.appendChild(link);
  link.click();
  link.parentNode?.removeChild(link);
  window.URL.revokeObjectURL(url);
};
