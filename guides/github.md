# Connect public GitHub

In the local setup portal, a global or tenant administrator can connect a public repository hosted on `github.com`. No token, GitHub sign-in or app installation is needed. SimuRepo only reads public data. Keep private repositories, credentials and file links out of this form.

## Add a test project

1. Open **Administration** and choose **Projects**. Use an empty project. A global administrator can choose **Create project**, select the tenant and workspace, then enter a project ID and name. Review and confirm the change.
2. Under **Memberships**, give the person testing the repository the **Developer** role and access to this project. Preserve their existing assignments.
3. Return to **Projects** and choose **Connect public GitHub** for the new project. The separate **Integrations** screen uses a simulated GitHub installation.

## Review and save

1. Paste the repository URL into **Repository URL**. For example, use `https://github.com/owner/repository`. SimuRepo removes supported tracking parameters. Use the repository page itself, without a file path or branch suffix.
2. Leave **Branch (optional)** blank for the default branch or enter an exact branch name.
3. Choose **Review connection**. Check the owner, repository, branch and commit. Review only reads public metadata. **Edit details** lets you make changes before saving.
4. Choose **Save connection**. If the branch changed while you were reviewing it, review the new commit before saving. The project stays at the saved commit until you update it.

## Add public backend repositories

After saving the frontend, a tenant administrator can open **Administration** then **Projects** and choose **Backend repositories**. Choose **Add public GitHub backend**, paste the repository URL, optionally enter a branch and choose **Review backend**. Verify the owner, repository and commit before choosing **Save backend**. Repeat for each service. You can mix public GitHub and Azure Repos regardless of the frontend provider.

There is no fixed backend count. Fresh imports check up to three repositories at a time. GitHub must confirm that the repository is still public and has the same identity before SimuRepo can reuse its cached contracts. If a check fails, other repositories continue.

Return to the application to [import and check backend coverage](azure-devops.md#connect-backend-repositories). Expand **Backend coverage** to inspect each repository. Use **GET path details** to compare exact and prefix matches, local AI suggestions and unresolved reads. Existing frontend connections and drafts stay in place.

## Try the project

Choose **Open project** or open it from **Projects** as an assigned Developer with write access. Choose **Analyse repository** and **Start analysis** to inspect the saved revision. SimuRepo checks that the repository is still public and has the same identity before downloading the pinned source archive.

For a revision you have reviewed and are authorised to run, choose **Import frontend** and **Start frontend import**. Connection and static analysis can succeed even when a runtime dependency is unsupported. SimuRepo selects the React 18.3.1 or 19.3.1 profile from the lockfile. React DOM and linked packages must match the installed profile. Check the compatibility message and dependency findings before trying the [offline walkthrough](azure-devops.md#import-a-frontend-for-offline-rehearsal).

If a repository provides an offline application with fictional data, SimuRepo can select it even when another entry needs deployment settings. Check the selected path under **Full application**, then choose **Start full application**. A populated list can come from an in-memory provider, so the generated API counter may stay at zero. Choose **Run AI walkthrough** to test navigation separately. Expand **Walkthrough results** to see record sampling, verified feature groups and reasons for skipped actions.

Use **Show checks** to compare **Skipped originals** with **Alternate routes** when the runner tries another path. Open **Route details** to see where an action led. Choose **Download walkthrough report** to save all results as a text file. Check the screen labels before sharing it. **Walkthrough memory** lets you turn off or clear saved choices. See [how to read the results and manage saved choices](azure-devops.md#run-an-ai-walkthrough).

## Update the connection

In **Administration** under **Projects**, choose **Manage connection**, then **Update connection**. Review the latest commit for the saved branch or enter a different branch in the same repository. Before replacing a saved revision, download any findings or journey drafts you need. Changing the revision clears those items. To try a different repository or provider, use a separate project.

If a repository or branch is unavailable, check its public visibility and spelling. If GitHub limits anonymous requests, wait before trying again. An Azure DevOps PAT cannot be used for this connection.
