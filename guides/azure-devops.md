# Connect Azure DevOps

**Required PAT permission: Code → Read** (`vso.code`). Select only this scope. Leave write, manage, full access and all other scopes unselected.

Use this guide to connect an Azure Repos Git repository in **Azure DevOps Services (ADO)** at `dev.azure.com`. The connector is available to SimuRepo global administrators in the local setup portal. It does not support self-hosted Azure DevOps Server.

## Before you start

- In Azure DevOps, check that you can open the repository and read files on the branch you intend to analyse. A personal access token (PAT) can only use permissions your account already has.
- In SimuRepo, sign in with Microsoft and open **Administration**. For a new installation, choose **Continue setup** to create a tenant, workspace and project in order. Review and confirm each change. If the project already exists, open **Projects**.
- Check that your organisation permits local analysis of this repository. Connecting checks metadata. Analysis downloads a snapshot only when you request it.

## Create a read-only PAT

1. Sign in to the Azure DevOps organisation that owns the repository.
2. Open **User settings → Personal access tokens → + New Token**.
3. Give the token a recognisable name, such as **SimuRepo review**. Select the **one organisation** that owns the repository and the shortest practical expiry.
4. Under **Scopes**, choose **Custom defined**. Expand **Show all scopes** if needed. Under **Code**, select **Read**. Leave all other scopes unchecked.
5. Choose **Create** and copy the token while it is visible. Treat it like a password. Paste it only into the **Personal access token** field in your trusted SimuRepo portal. Keep it out of repository URLs, chat, screenshots and support tickets.

The organisation and scope limit what the PAT can access. It may still read other repositories your account can read in that organisation. Choosing a repository in SimuRepo does not restrict the token itself to that repository.

## Connect the repository

In **Administration → Projects**, find the SimuRepo project that should receive the analysis and choose **Connect Azure DevOps**. The Azure DevOps project name may differ from the SimuRepo project name.

For example, if the repository address is `https://dev.azure.com/example-team/Customer%20Portal/_git/WebApp`, follow these steps.

1. Enter `example-team` in **Organisation** and paste your PAT into **Personal access token**.
2. Choose **Browse projects**. SimuRepo lists projects with enabled Git repositories your account can access.
3. Select `Customer Portal` under **Azure DevOps project**, then `WebApp` under **Repository**. Changing projects clears the repository selection.
4. Choose **Connect repository**.

## Choose the branch

Under **Review the connection**, check the repository. Use **Change repository** to return to the lists or **Disconnect** to change the organisation or PAT.

- Select **Branch to analyse** for a one-time choice. Check the displayed commit before analysing.
- Choose **Set as SimuRepo default** to remember that branch for everyone using this repository in this SimuRepo project. On the next connection, SimuRepo selects the saved branch and looks up its latest commit.
- Choose **Follow Azure DevOps default** to remove the saved preference and use the repository's default again.

These controls leave Azure DevOps unchanged. Saving a preference requires no additional PAT permissions and downloads no source files.

## Analyse and save the results

Choose **Analyse repository** to download a ZIP of the displayed commit to the local API. Your browser analyses selected JavaScript and TypeScript files and the root `package.json`. This step does not install dependencies, run the application, send source to an AI service or publish a lesson.

Review the detected dependencies, modules, routes, forms and tests. Computed paths may need manual review. Choose **Download report** before leaving to keep the JSON summary. Store it securely because it includes repository and module names.

SimuRepo keeps the PAT in memory for this connection and clears it after analysis, on disconnect or when you leave the connection screen. To reconnect, enter a PAT again. Disconnecting does not revoke the token in Azure DevOps. When you finish, or immediately if the token is exposed, open **User settings → Personal access tokens**, select the token and choose **Revoke**.

## Troubleshoot the connection

- **Token creation is unavailable.** Ask your Azure DevOps administrator whether your organisation permits a short-lived PAT with Code (Read).
- **Connection failed.** Recheck the organisation, PAT expiry and Code (Read) scope. Confirm the token owner can open the repository. If the token expired or was revoked, create a replacement with the same minimal scope.
- **Default branch unavailable.** Choose an available branch and save a replacement default if needed. If no branches appear, check that you can read a branch with at least one commit.
- **Connection succeeded but analysis failed.** Check for supported source files. The local connector accepts archives up to 64 MiB compressed and 192 MiB expanded, with up to 8,000 selected files totalling 48 MiB. It skips individual files over 2 MiB. Extra PAT permissions will not change these limits.

[Manage access](manage.md) · [Troubleshooting](help.md) · [Return to the help centre](../README.md)
