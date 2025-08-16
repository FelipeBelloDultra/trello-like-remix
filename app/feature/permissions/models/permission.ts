export interface Permission {
  id: string;
  action: string;
  description: string | null;
  name: string;
  scope: string;
}
