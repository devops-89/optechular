export interface SubModule {
  label: string;
  url: string;
}

export interface SidebarLinkItem {
  label: string;
  url?: string;
  subModules?: SubModule[];
}
