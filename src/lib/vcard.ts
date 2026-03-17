export interface VCardData {
  firstName: string;
  lastName: string;
  organization: string;
  title: string;
  phone1: string;
  phone2: string;
  email: string;
  address: string;
  linkedIn?: string;
}

export function generateVCF(data: VCardData): string {
  const vcfContent = `BEGIN:VCARD
VERSION:3.0
FN:${data.firstName} ${data.lastName}
N:${data.lastName};${data.firstName};;;
ORG:${data.organization}
TITLE:${data.title}
TEL;TYPE=CELL,VOICE:${data.phone1}
TEL;TYPE=CELL,VOICE:${data.phone2}
EMAIL:${data.email}
ADR;TYPE=WORK:;;${data.address};;;;
${data.linkedIn ? `URL:${data.linkedIn}` : ''}
END:VCARD`;

  return vcfContent;
}

export function downloadVCF(data: VCardData, filename: string = 'contact.vcf'): void {
  const vcfContent = generateVCF(data);
  const blob = new Blob([vcfContent], { type: 'text/vcard;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

export const malickSarrVCard: VCardData = {
  firstName: 'Malick',
  lastName: 'SARR',
  organization: 'Université du Sine Saloum El Hadj Ibrahima NIASS (USSEIN)',
  title: 'Directeur de l\'incubateur Dekkal Yaakaar',
  phone1: '+221 77 572 98 11',
  phone2: '+221 76 555 66 88',
  email: 'sasarr.malick@gmail.com',
  address: 'Sing Sing, Kaolack, Sénégal',
  linkedIn: 'https://www.linkedin.com/in/malick-sarr-67795a274'
};
