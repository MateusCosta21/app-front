type UsersTypes = {
  img?: string,
  text?: string,
  variant?: string,
};

type WorkspaceTypes = {
  logo: string;
  name: string;
};

export type RoleTypes = {
  role: string;
  workspace?: WorkspaceTypes;
  tags: string[];
  users?: UsersTypes[];
  status: boolean;
};