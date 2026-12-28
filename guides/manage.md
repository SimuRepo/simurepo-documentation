# Manage access

This guide is for global and tenant administrators. The person needs an existing Microsoft account in the configured organisation. Adding a membership grants access to SimuRepo.

For repository setup and personal access token permissions, see [Connect Azure DevOps](azure-devops.md).

## Choose the right administrator

| Role | Responsibilities |
| --- | --- |
| Global administrator | SimuRepo staff manage tenants, workspaces, projects and administrator grants. New global grants require an enabled Microsoft member account with a sign-in name ending in `@simurepo.com`. |
| Tenant administrator | Manage memberships, project access, training grants, repository connections and encrypted PATs for assigned tenants. Review administrative changes for those tenants. |

As a global administrator, open **Administration → Administrators → Grant tenant administrator**. Choose the tenant. For platform access, choose **Grant global administrator** instead.

1. Enter the person's **Microsoft email** and choose **Find user**. Check the returned name and sign-in address. If several accounts match, use the exact sign-in address.
2. Select **Review change** and verify the account and scope. Select **Confirm change** to grant access.
3. To remove a tenant grant, choose **Revoke tenant access** for that tenant. To reinstate it, select **Restore tenant access** on the existing row.

For your own tenant grant, you can choose **Use my account**. If the directory is unavailable, **Use object ID instead** accepts a verified Microsoft object ID. Only global administrators can appoint or revoke administrators.

The two grants are independent. A global administrator who needs to manage a saved PAT also needs a tenant administrator grant for that tenant. Assign a Developer membership and the project separately for analysis. Sign in again to refresh navigation after an access change.

## Add a colleague

1. Open **Administration → Memberships → Add membership**.
2. Check the tenant and workspace, even if they were preselected.
3. As a tenant administrator, enter the verified Microsoft object ID and display name. Ask the identity owner for the object ID in the configured Microsoft directory. Global administrators can also use **Find user** with the Microsoft email and verify the sign-in address. This links an existing account and never creates or invites a Microsoft user.
4. Select only the required workspace roles and projects. For a learner, add the exact project, release and audience associated with the published lesson.
5. Choose **Review change**. Check the person and every grant, then choose **Confirm change**. Check **Audit history** and ask the colleague to retry access.

For a person who only submits requests, start with **REQUESTER** and the requested project. An account’s display name does not determine its privileges.

## Change or remove access

**Edit** replaces the existing grant selection. Check permissions that must remain before saving. **Revoke** disables the membership. **Restore** lets you review the grants before reactivating it. The Microsoft account continues to exist.

Platform access is managed separately under **Administrators**. Removing a workspace membership does not remove administrator access. Avoid granting platform access to solve a missing business permission.

## Check what happened

Global administrators can use **Activity** to review recent training events. “Project unavailable” means the event has no project information. **Audit history** shows recent administrative changes. If saving is interrupted or another administrator made an edit, refresh and inspect the history before resubmitting.

[Role guide](access.md) · [Return to the help centre](../README.md)
