export interface Enumerator {
  id: string;
  lastName: string;
  firstName: string;
  middleName: string;
  schoolGraduated: string;
  experience: string;
  address: string;
  status: 'Available' | 'Recommended' | 'Hired';
  documentLinks: string[];
  email: string;
  phone: string;
  skills: string[];
  philSysNumber?: string;
  courseGraduated?: string;
  municipality?: string;
  barangay?: string;
  assignedSurveys?: SurveyAssignment[];
  isBeingEdited?: boolean;
  editedBy?: string;
}

export interface SurveyAssignment {
  id: string;
  surveyType: string;
  startDate: string;
  endDate: string;
}

export interface BlockchainTransaction {
  id: string;
  action: 'Add' | 'Update' | 'Recommend' | 'Hire' | 'Delete' | 'Edit Attempt';
  userRole: 'Admin' | 'LGU';
  userName: string;
  enumeratorId: string;
  enumeratorName: string;
  timestamp: Date;
  transactionHash: string;
  details: string;
}

export const mockEnumerators: Enumerator[] = [
  {
    id: 'enum-001',
    lastName: 'Santos',
    firstName: 'Maria',
    middleName: 'Reyes',
    schoolGraduated: 'University of the Philippines',
    experience: '5 years in census data collection',
    address: 'Quezon City, Metro Manila',
    status: 'Available',
    documentLinks: [
      'https://drive.google.com/resume.pdf',
      'https://drive.google.com/certifications.pdf'
    ],
    email: 'maria.santos@email.com',
    phone: '+63 917 123 4567',
    skills: ['Data Collection', 'Field Survey', 'MS Office']
  },
  {
    id: 'enum-002',
    lastName: 'Cruz',
    firstName: 'Juan',
    middleName: 'dela',
    schoolGraduated: 'Ateneo de Manila University',
    experience: '3 years in field enumeration',
    address: 'Makati City, Metro Manila',
    status: 'Recommended',
    documentLinks: [
      'https://drive.google.com/resume.pdf'
    ],
    email: 'juan.cruz@email.com',
    phone: '+63 917 234 5678',
    skills: ['GIS Mapping', 'Data Entry', 'Survey Tools']
  },
  {
    id: 'enum-003',
    lastName: 'Bautista',
    firstName: 'Ana',
    middleName: 'Lopez',
    schoolGraduated: 'De La Salle University',
    experience: '7 years in census operations',
    address: 'Manila City, Metro Manila',
    status: 'Hired',
    documentLinks: [
      'https://drive.google.com/resume.pdf',
      'https://drive.google.com/diploma.pdf'
    ],
    email: 'ana.bautista@email.com',
    phone: '+63 917 345 6789',
    skills: ['Team Leadership', 'Data Analysis', 'Training']
  },
  {
    id: 'enum-004',
    lastName: 'Gonzales',
    firstName: 'Pedro',
    middleName: 'Mendoza',
    schoolGraduated: 'Polytechnic University of the Philippines',
    experience: '2 years in survey enumeration',
    address: 'Pasig City, Metro Manila',
    status: 'Available',
    documentLinks: [
      'https://drive.google.com/resume.pdf'
    ],
    email: 'pedro.gonzales@email.com',
    phone: '+63 917 456 7890',
    skills: ['Mobile Data Collection', 'GPS Navigation']
  },
  {
    id: 'enum-005',
    lastName: 'Reyes',
    firstName: 'Isabel',
    middleName: 'Garcia',
    schoolGraduated: 'University of Santo Tomas',
    experience: '4 years in field research',
    address: 'Taguig City, Metro Manila',
    status: 'Available',
    documentLinks: [
      'https://drive.google.com/resume.pdf',
      'https://drive.google.com/references.pdf'
    ],
    email: 'isabel.reyes@email.com',
    phone: '+63 917 567 8901',
    skills: ['Statistical Software', 'Field Survey', 'Report Writing']
  },
  {
    id: 'enum-006',
    lastName: 'Villanueva',
    firstName: 'Carlos',
    middleName: 'Torres',
    schoolGraduated: 'Far Eastern University',
    experience: '6 years in census enumeration',
    address: 'Caloocan City, Metro Manila',
    status: 'Recommended',
    documentLinks: [
      'https://drive.google.com/resume.pdf'
    ],
    email: 'carlos.villanueva@email.com',
    phone: '+63 917 678 9012',
    skills: ['Community Engagement', 'Bilingual', 'Data Quality Control']
  }
];

export const mockBlockchainTransactions: BlockchainTransaction[] = [
  {
    id: 'tx-001',
    action: 'Add',
    userRole: 'Admin',
    userName: 'Admin User',
    enumeratorId: 'enum-001',
    enumeratorName: 'Maria R. Santos',
    timestamp: new Date('2025-01-15T09:30:00'),
    transactionHash: '0x7f9fade1c0d57a7af66ab4ead79fade1c0d57a7af66ab4ead7c2c2eb7b11a91385',
    details: 'New enumerator added to registry'
  },
  {
    id: 'tx-002',
    action: 'Add',
    userRole: 'Admin',
    userName: 'Admin User',
    enumeratorId: 'enum-002',
    enumeratorName: 'Juan D. Cruz',
    timestamp: new Date('2025-01-15T10:15:00'),
    transactionHash: '0x8a1bfde2d1e68b8bg77bc5fbe8e80gfe2d1e68b8bg77bc5fbe8d3d3fc8c22b92486',
    details: 'New enumerator added to registry'
  },
  {
    id: 'tx-003',
    action: 'Recommend',
    userRole: 'LGU',
    userName: 'Quezon City LGU',
    enumeratorId: 'enum-002',
    enumeratorName: 'Juan D. Cruz',
    timestamp: new Date('2025-01-16T14:20:00'),
    transactionHash: '0x9b2cgef3e2f79c9ch88cd6gfc9f91hgf3e2f79c9ch88cd6gfc9e4e4gd9d33c03597',
    details: 'Enumerator recommended for hiring'
  },
  {
    id: 'tx-004',
    action: 'Add',
    userRole: 'Admin',
    userName: 'Admin User',
    enumeratorId: 'enum-003',
    enumeratorName: 'Ana L. Bautista',
    timestamp: new Date('2025-01-16T16:45:00'),
    transactionHash: '0xac3dhfg4f3g80d0di99de7hgd0g02ihg4f3g80d0di99de7hgd0f5f5he0e44d146a8',
    details: 'New enumerator added to registry'
  },
  {
    id: 'tx-005',
    action: 'Hire',
    userRole: 'Admin',
    userName: 'Admin User',
    enumeratorId: 'enum-003',
    enumeratorName: 'Ana L. Bautista',
    timestamp: new Date('2025-01-17T11:30:00'),
    transactionHash: '0xbd4eigh5g4h91e1ej00ef8ihe1h13jih5g4h91e1ej00ef8ihe1g6g6if1f55e257b9',
    details: 'Enumerator hired for census project'
  },
  {
    id: 'tx-006',
    action: 'Update',
    userRole: 'Admin',
    userName: 'Admin User',
    enumeratorId: 'enum-001',
    enumeratorName: 'Maria R. Santos',
    timestamp: new Date('2025-01-18T09:00:00'),
    transactionHash: '0xce5fjih6h5i02f2fk11fg9jih2i24kji6h5i02f2fk11fg9jih2h7h7jg2g66f368ca',
    details: 'Enumerator profile updated'
  },
  {
    id: 'tx-007',
    action: 'Add',
    userRole: 'Admin',
    userName: 'Admin User',
    enumeratorId: 'enum-004',
    enumeratorName: 'Pedro M. Gonzales',
    timestamp: new Date('2025-01-18T13:15:00'),
    transactionHash: '0xdf6gkji7i6j13g3gl22gh0kji3j35lkj7i6j13g3gl22gh0kji3i8i8kh3h77g479db',
    details: 'New enumerator added to registry'
  },
  {
    id: 'tx-008',
    action: 'Add',
    userRole: 'Admin',
    userName: 'Admin User',
    enumeratorId: 'enum-005',
    enumeratorName: 'Isabel G. Reyes',
    timestamp: new Date('2025-01-19T10:30:00'),
    transactionHash: '0xeg7hlkj8j7k24h4hm33hi1lkj4k46mlk8j7k24h4hm33hi1lkj4j9j9li4i88h580ec',
    details: 'New enumerator added to registry'
  },
  {
    id: 'tx-009',
    action: 'Add',
    userRole: 'Admin',
    userName: 'Admin User',
    enumeratorId: 'enum-006',
    enumeratorName: 'Carlos T. Villanueva',
    timestamp: new Date('2025-01-19T15:45:00'),
    transactionHash: '0xfh8imlk9k8l35i5in44ij2mlk5l57nml9k8l35i5in44ij2mlk5k0k0mj5j99i691fd',
    details: 'New enumerator added to registry'
  },
  {
    id: 'tx-010',
    action: 'Recommend',
    userRole: 'LGU',
    userName: 'Manila LGU',
    enumeratorId: 'enum-006',
    enumeratorName: 'Carlos T. Villanueva',
    timestamp: new Date('2025-01-20T08:20:00'),
    transactionHash: '0xgi9jnml0l9m46j6jo55jk3nml6m68onn0l9m46j6jo55jk3nml6l1l1nk6k00j702ge',
    details: 'Enumerator recommended for hiring'
  }
];

export const users = {
  admin: {
    username: 'admin',
    password: 'admin123',
    role: 'Admin' as const,
    fullName: 'Capiz System Administrator'
  },
  lgu: {
    username: 'lgu',
    password: 'lgu123',
    role: 'LGU' as const,
    fullName: 'Capiz, LGU'
  },
  // Add new accounts here:
  newAdmin: {
    username: 'newadmin',
    password: 'newpassword123',
    role: 'Admin' as const,
    fullName: 'Iloilo System Administrator'
  },
  newLGU: {
    username: 'newlgu',
    password: 'newlgupass123',
    role: 'LGU' as const,
    fullName: 'Iloilo City, LGU'
  }
};