// What the dashboard shows about a user's GitHub connection.
export function githubStatus({ githubClient, githubService }, user) {
  const configured = Boolean(githubClient && githubService);
  const connection = configured ? githubService.getConnection(user.id) : null;
  return {
    configured,
    connected: Boolean(connection),
    login: connection?.login ?? null,
    avatarUrl: connection?.avatarUrl ?? null,
    canAccessPrivateRepos: connection?.canAccessPrivateRepos ?? false,
    // Accounts created with GitHub have no password, so GitHub is their only way in.
    canDisconnect: Boolean(connection) && user.hasPassword,
  };
}
