# Manage access

This guide is for authorised platform administrators. The person needs an existing Microsoft account in the configured organisation. Adding a membership grants access to SimuRepo.

For repository setup and personal access token permissions, see [Connect Azure DevOps](azure-devops.md).

## Add a colleague

1. Open **Administration → Memberships → Add membership**.
2. Check the tenant and workspace, even if they were preselected.
3. Enter the colleague’s Microsoft email and choose **Find user**. Verify the returned sign-in address and display name. If more than one account matches, stop and confirm the intended identity.
4. Select only the required workspace roles and projects. For a learner, add the exact project, release and audience associated with the published lesson.
5. Choose **Review change**. Check the person and every grant, then choose **Confirm change**. Check **Audit history** and ask the colleague to retry access.

For a person who only submits requests, start with **REQUESTER** and the requested project. An account’s display name does not determine its privileges.

## Change or remove access

**Edit** replaces the existing grant selection. Check permissions that must remain before saving. **Revoke** disables the membership. **Restore** lets you review the grants before reactivating it. The Microsoft account continues to exist.

Platform access is managed separately under **Administrators**. Removing a workspace membership does not remove administrator access. Avoid granting platform access to solve a missing business permission.

## Check what happened

**Activity** shows recent training events. “Project unavailable” means the event has no project information. **Audit history** shows recent administrative changes. If saving is interrupted or another administrator made an edit, refresh and inspect the history before resubmitting.

[Role guide](access.md) · [Return to the help centre](../README.md)
