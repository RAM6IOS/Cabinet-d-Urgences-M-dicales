export type Language = 'fr' | 'ar';

export type PageRoute =
  | 'accueil'
  | 'le-cabinet'
  | 'nos-services'
  | 'prendre-contact'
  | 'demande-rendez-vous';

export interface NavigateOptions {
  hash?: string;
}

export type NavigateFn = (route: PageRoute, options?: NavigateOptions) => void;

export interface ToastMessage {
  id: number;
  title: string;
  detail: string;
  icon: string;
}
