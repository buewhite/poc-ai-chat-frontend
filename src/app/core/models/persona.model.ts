export interface Persona {
  id: string;             // English alphanumeric only (primary key)
  name: string;
  detail: string;
  userEnableFlag: 'Y' | 'N';
  createdAt?: string;
  updatedAt?: string;
  createdBy?: string;
}

export interface PersonaCreatePayload {
  id: string;
  name: string;
  detail: string;
  userEnableFlag: 'Y' | 'N';
}
