# Connect Azure DevOps

**Required PAT permission: Code → Read** (`vso.code`). Select only this scope. Leave write, manage, full access and all other scopes unselected.

Use this guide to connect an Azure Repos Git repository in **Azure DevOps Services (ADO)** at `dev.azure.com`. The connector is available to global and tenant administrators in the local setup portal. It does not support self-hosted Azure DevOps Server.

## Before you start

- In Azure DevOps, check that you can open the repository and read files on the branch you intend to analyse. A personal access token (PAT) can only use permissions your account already has.
- In SimuRepo, sign in with Microsoft and open **Administration**. For a new installation, a global administrator must choose **Continue setup** to create a tenant, workspace and project in order. Review and confirm each change. If the project already exists, open **Projects**.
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

- Select the **Repository branch**. Check the displayed commit before saving.
- Choose **Set as SimuRepo default** to remember that branch for everyone using this repository in this SimuRepo project. On the next connection, SimuRepo selects the saved branch and looks up its latest commit.
- Choose **Follow Azure DevOps default** to remove the saved preference and use the repository's default again.

These controls leave Azure DevOps unchanged. Saving a preference requires no additional PAT permissions and downloads no source files.

## Save a connection

Choose **Save connection** to keep the organisation, Azure project, repository, branch and commit in the local SimuRepo database. When a tenant administrator saves a connection, the local backend also encrypts the PAT for that project. A global administrator without this tenant grant can save connection details only. This completes repository setup in Administration. Choose **Open project** if you also have developer access, or hand over to an assigned developer. To grant access, use **Memberships** to assign the Developer role and this project. Saving a snapshot leaves your default branch preference unchanged.

Each SimuRepo project has one saved connection. Replacing it also clears its saved findings and journey drafts. Download the report and each journey you want to keep before confirming replacement.

## Connect backend repositories

A tenant administrator can connect multiple backend repositories to a project. There is no fixed repository count limit. Start with a saved frontend from either supported provider. You can also leave the list empty.

1. In **Administration**, choose **Projects** and open **Backend repositories** beside your project.
2. Choose **Add Azure DevOps backend**. If the frontend has a saved PAT, **Reuse saved PAT** is selected and the organisation is filled in. You can also select a saved backend PAT from this project. To use another organisation or credential, choose **Enter a new PAT**. If no PAT is saved, enter the organisation and a PAT with **Code (Read)**. Choose **Browse repositories** and select an Azure project. Tick one or more repositories. **Find repositories** filters the list without clearing your selections. Connected repositories are disabled. Choose **Clear selection** to start over. For a public source, use [Add public GitHub backend](github.md#add-public-backend-repositories).
3. Choose **Review backend** or **Review 2 backends** if you selected two. SimuRepo reviews up to three repositories at once. If any fail, check the messages beside their names and retry or deselect them. Check each branch and commit. Use **Edit selection** to return to the list. Choose **Save backend** or the numbered save button to confirm. Repositories save in selection order. If one fails, previously saved repositories stay connected. Review the remaining selection before retrying. Repeat for other Azure projects. Only tenant administrators can reuse a PAT. The server checks the original organisation and uses the saved credential without revealing it in the browser. Each backend receives its own encrypted copy under your local Windows account. Replacing or deleting the original saved PAT leaves the other copies unchanged. Expiry or revocation in Azure DevOps affects every copy.
4. As an assigned Developer with write access, open the project in the application. Choose **Import frontend**, then **Start frontend import**. To include private Azure backends, the same account also needs tenant administrator access.
5. Expand **Repository progress** while the import runs. After it finishes, open **Backend coverage** to see which repositories were analysed, which used cached contracts, which GET paths matched and where definitions conflict. Try **Run AI walkthrough** to check how the fictional responses work in the application.

### How repeat imports work

A fresh frontend import or preview checks up to three backend repositories at once. SimuRepo saves the extracted response shapes locally with each connection. It checks access with the provider before reusing shapes for the same commit. The cache excludes source archives, example values and credentials. Removing a backend also removes its cached contracts.

A new backend, changed commit or updated contract reader requires fresh analysis. A branch moving upstream leaves its saved commit unchanged until you choose **Update backend** and save a new pin. The frontend still downloads on a fresh import.

If a repository is unavailable, the other checks continue. Review its message for an access issue, changed revision, invalid archive or provider limit. Fix the issue and import again. A failed access check prevents reuse of cached shapes. Large projects still depend on available memory, individual archive size limits and provider quotas.

### Which contracts can be used

Expand **Backend coverage** and select a repository to see file counts, supported routes and reasons for skipped responses. Open **GET path details**, choose **Unmatched only** and search for a path. The total counts distinct supported frontend GET paths. Restricted and computed URLs stay outside that count.

SimuRepo reads OpenAPI or Swagger JSON and YAML specifications named openapi, swagger or api-docs with local references. It also reads Spring GET mappings, Java records, inherited fields and DTO or entity fields, including classes using Lombok. It follows common response wrappers, collections and pages. Each shape can include up to 32 fields and three levels of nested objects. The reader keeps up to 500 shapes per repository.

An exact GET path takes priority. SimuRepo also compares compatible gateway, service and version prefixes and recognises simple identifier parameters. Different explicit versions and conflicting definitions stay unresolved. Supported responses use fictional values. For example, an order under a numbered account can carry that account's ID in both the accountId field and the nested account.

When a response is unclear, local AI can suggest an object, list or collection wrapper from anonymous usage clues and backend type hints. The model receives counts and predefined labels only. Suggestions appear separately from confirmed matches. If the local model is unavailable, static matches still work. To launch while review is pending, choose **Continue without AI review**. Manual mock choices take priority. Run **AI walkthrough** to check the rendered screens.

The local reader does not start backend services, query databases or copy example values. Business rules, authorisation and write behaviour still need review.

Expand a saved backend to **Update backend** or **Remove backend**. For an Azure update, the current backend PAT is selected by default. You can choose another PAT for the same organisation. If browsing or review fails, check that the selected PAT can read the repository. Use **Change PAT** after browsing to switch credentials. Removal deletes that backend credential. Import again to pick up changes. An already open preview keeps its original data until cleared or expired.

## Import a frontend for offline rehearsal

On a local development installation, open **Projects** and select the connected project as a Developer. Only import a revision you have reviewed and are authorised to run locally.

1. Choose **Import frontend**. Check the saved commit and the access method. An eligible tenant administrator can use the saved PAT. Otherwise use a one-time Code (Read) PAT.
2. Choose **Start frontend import**. The browser examines supported source files, React application entries, route declarations and possible API calls. Preview source stays in this tab for up to one hour. Local AI prioritises checks and suggests response shapes for unresolved GET requests. It receives counts and anonymous clues such as list usage, pagination and expected collection fields. The prompt excludes source code, endpoint paths, query values and credentials. If the model is unavailable, continue with the static results.
3. Under **Application checks**, expand **Review route declarations** to see file names and line numbers. A linked route file can still point to a screen outside the prepared bundle. Expand an application to check its dependencies. Review dependency errors. Some entries support only startup and detected home pages. Other lazy routes are excluded from that test.
4. Expand **Review API calls**. Check the file and line for each call that needs review. Wait for **Local AI review** to finish before launching a preview with its suggestions. The model reviews up to 12 groups of similar reads. Supported suggestions apply automatically to future launches in this tab when there is room in the fixture budget. The runner prefers recognised response contracts. Choose **Skip generated response** to opt out of a suggestion or select an example object or list to override it. No AI suggestion enables writes. These choices apply to this project, repository and commit in the current workspace until reload or sign-out.
5. Return to the application, select a fictional role if prompted and choose **Test startup in Docker**. This sends linked files to the isolated local runner and returns a single image. Check it for errors, missing content and unexpected sign-in prompts. The test ends without recording. Rehearse the actual journey before relying on any screen.

### Open the full application

From **Projects**, open the connected project and choose **Open full application**. This uses the approved source already in the tab or retrieves the saved revision with your permitted PAT. No findings or journey drafts are replaced.

Select the application if more than one is available, choose a fictional role if prompted and select **Start full application**. The complete host or standalone app opens in a dedicated view with the linked modules included, fictional read-only data and recording off. **Full screen** hides the browser controls. Choose **End preview** to return.

If the host is blocked, review the import diagnostics. Individual remote modules and startup-only tests cannot substitute for the full host.

## Run an AI walkthrough

1. Open **Import frontend** or **Open full application**. Select the complete application and a fictional role. If you used import, wait for the initial AI review.
2. Choose **Run AI walkthrough**. Playwright explores the application in network-disabled Docker. It follows visible internal links, switches modules and tabs, opens records and tries blank fields with fictional values. Each check starts in a fresh browser session. Playwright repeats the steps needed to reach a control, including field changes that reveal more options. It skips sensitive controls, leaves existing values alone and blocks form submission. Recording stays off.
3. Watch the queue grow as the walkthrough discovers more checks. It continues until the queue is empty or a safety limit stops it. **Cancel walkthrough** stops the run and keeps the results so far.
4. Open **Walkthrough results** to see which interactions worked. Use **Show checks** to find skipped checks and issues. When the runner tries another route, choose **Skipped originals** or **Originals to review** to see only the first attempts. Use **Next checks** and **Previous checks** to move through 50 results at a time.
5. Choose **Start full application** to try the retained responses. They stay in this tab for the current project, login and revision. They do not train the model or change the real API. Repeat the walkthrough for other roles. If a screen keeps displaying an earlier error after navigation, choose **Reset application**.

### How the walkthrough chooses checks

SimuRepo tries a new route or control before spending more time on another record with the same layout. It samples up to three targets for each recognised numeric record route or repeated table action. When a whole list appears together it picks the first, middle and last items. Links with different destinations such as details and edit stay separate. The walkthrough can still miss differences that only appear on individual records.

For applications with a simulated navigation map, the runner uses the router?s index page, unambiguous child paths and nested links to build local destinations. It can recognise calendar filters and tab status changes without exporting query values. A filter change alone does not verify the click.

Tabs in the same tab list keep their identity when a count badge changes or switching tabs changes the URL. For supported Faker imports, the walkthrough starts each isolated check with a consistent sequence of fictional data. Your interactive preview can show different examples.

### Read the results

Choose **Download walkthrough report** to save a plain text file before leaving the page. It includes the summary, every processed check across all pages and filters, alternate routes and route details, even when collapsed. If you cancel after a result arrives, the download includes the partial results. The file is created in your browser. Review screen and route names before sharing it. No screenshots, source code, credentials or saved route preferences are attached.

**Original checks** count each planned interaction or screen once. **Alternate routes** shows how many extra attempts passed, were skipped or need review. **All attempts** tracks progress through the combined queue. For example, if 9 original checks and 2 alternate routes were skipped, the original skip count is 9. A working alternative leaves the original result intact.

**Feature groups** combine similar route or control checks. A group counts as covered when at least one check passes without missing or denied requests. **Record interactions** show how many attempts to open a record were verified. Targets outside the sample are reported separately. They do not count as passes or skips.

Expand **Walkthrough results** to see skip reasons. For long lists, choose **Tried groups without a pass** to see one example per unsuccessful group, or **Rechecked** to review delayed controls. During a check, Playwright can wait once for the same control to appear or for an earlier click to take effect. It never repeats that click to force a result. If a control disappears, a page redirects or a popup is blocked, the report explains what happened.

A **verified** interaction produced an observable change, such as a new panel or page. A **skipped** check can mean a redirect, a missing control or a click with no observable effect. **Popup blocked** means a control tried to open a new window. The walkthrough kept it closed. A loaded screen can still have missing API responses. Repeated requests already reported on Home are counted separately. A field can count more than once if different paths lead to the same form. Labels identify simulated chat, editors, PDF viewers, maps and reports.

Open **Route details** on a skipped check to compare the expected and reached screens and see whether a safe alternative was available. Restricted destinations are hidden. Query strings are omitted. Use **Show checks** and choose **Alternate routes** to find the related attempt by number.

**Visual change detected** means the runner saw a stable change, such as a new drawing on a canvas. The offline browser compares frames in memory. It excludes the clicked control and masks sensitive and moving regions from comparison. It sends no frames to the model or portal. This comparison can add time to a walkthrough. Small, transient or offscreen changes may go unverified.

The walkthrough compares drawers, panels and selection state before and after an interaction. It can check a safe internal redirect separately. **Observed redirect matched** means a click reached a destination previously observed for that route. A safe internal popup destination can open in a fresh offline check with no access to the original window. External destinations stay blocked. A successful screen check leaves the original skipped click visible.

**Application root** identifies the start address, which can differ from a page named Home. **External site blocked** and **Service link blocked** identify popup destinations the offline browser cannot open. These checks stay skipped.

**Return from another tab to the original view** is a separate check for a record control that navigated to the view already on screen. The runner opens a different tab in a fresh session, then tries the original control. It checks that the address and visible content return to their earlier state. The original unchanged click stays skipped.

When several safe alternatives are available, local AI can choose between an observed link, a fresh parent screen, a direct route or a redirect destination. It can also wait for a quiet screen before trying a delayed control. It receives only predefined labels describing the interaction, skip reason, navigation evidence and available choices. For example, it can learn that a tab followed a field change or that the screen was unchanged after waiting. If the model is unavailable, the runner uses the first safe option. Every alternative must pass its own check.

### Control what the browser remembers

**Walkthrough memory** is on by default. After a run, the browser remembers successful route strategies for up to 30 days, with a maximum of 256 entries. It stores hashed identifiers, the selected strategy and a timestamp. Choices are scoped to your sign-in, workspace, project, repository versions, application and role. The next walkthrough may use a saved choice only when the runner offers that option again. The **(reused)** label means the runner tried it again. If the check fails, the browser drops that preference.

Turn off **Remember successful route choices in this browser** before a run to skip reading and saving preferences for that run. After a walkthrough, choose **Clear saved route choices** to clear the current scope. The application can keep working when browser storage is unavailable.

### Repair missing reads

For eligible GET failures, local AI receives anonymous usage clues and the previous response shape. Playwright tests one change at a time by repeating the affected visits. It keeps a change only if an error clears or fewer requests are unmapped. Every affected check must still work, try at least as many fields and have no increase in missing or denied requests. If a fix reveals another screen, the walkthrough explores it and reviews new read failures. Manual choices take priority. Under **Review API calls**, use **Skip generated response** to opt out.

### Understand partial coverage

The walkthrough checks what the selected role can reach through supported controls. Hidden screens, unsupported widgets, protected actions and other roles can remain unchecked. Rehearse the workflow you intend to record.

- Each run allows up to 4,096 distinct checks, 4,096 retests and 12 retained response changes. Local AI can review up to 512 eligible GET endpoints. Exploration and retesting share a 40-minute budget.
- A path can include up to 12 clicks. At each state the runner can collect up to 512 eligible links and 512 eligible controls. It tries up to 64 fields within ten seconds per form pass.
- **Partial coverage** flags skipped or unfinished work. The report identifies time, queue, navigation, control, field or AI repair limits when reached.

## Explore the application

Expand the application entry and choose the fictional application role if one is required. **All detected modules (fictional)** simulates supported module flags in the linked source. Choose a single module or **Use the app default** to compare menus. This does not grant access to any real system. Role checks or server-side rules can still hide a screen.

1. Choose **Open interactive preview**. It starts the application with recording off. The default **Observer** has read-only access to fictional data. To practise edits, select **Operator** under **Preview settings** before launching.
2. Choose **Full screen** to enlarge the application. Click controls, use the arrow keys or choose **Tab**. Use **Fill focused field** for sample text and **Refresh view** after a delayed update. Choose **Exit full screen** to return.
3. Check the runtime API counts. **Generated on demand** counts responses inferred as you navigate. **Unmapped** counts unsupported requests and **denied** counts access refusals. The counters track requests, so retries can increase them. Verify the screens that matter for the lesson.
4. For a full application, choose **Use for rehearsal** to keep these settings temporarily, then **End preview**. Open the saved plan of your claimed training request in the same tab. Only the author starts a recording from rehearsal.

SimuRepo uses the React and React DOM versions in one root npm v2/v3 or Yarn Classic lockfile to select a local offline profile. Both must match 18.3.1 or 19.3.1. Linked dependencies are checked against that profile. A different patch version may require a new profile.

The React 19 profile supports selected React Router 7, React Admin and Tailwind 4 packages. When available, an entry using the in-memory FakeRest provider is preferred for offline preview. An entry requiring deployment settings can remain blocked. Some fonts, theme extensions and sample downloads are omitted. Do not enter service credentials. If a profile was added after import, restart the local services and import the saved revision again.

The React 18 profile includes supported editors, tables, calendars, charts, drag-and-drop controls and mapping libraries. The runner installs only its own pinned public packages with install scripts disabled. A repository cannot choose install commands.

End an existing preview and start a new one to pick up runner changes. For supported Axios requests, the runner reads the linked code to recognise lists, individual records, pagination and versioned API paths. It can supply a fictional profile, people for a picker, notification counts and a read-only app availability check. The availability check uses an isolated address and accepts only the expected query fields. It cannot update an account or grant access.

Some screens close a messaging connection when you leave them. For supported SockJS connections, the preview can acknowledge one matching cleanup request for a fictional connection created in that browser session. It opens no live socket and deletes no application records.

### Recognise offline simulations

Some screens use services that normally run outside the application. In a full application preview, look for these labels before planning a recording.

| Label | What you can practise |
| --- | --- |
| **Offline chat simulation** | Choose a preset question and see a fictional response. No message is sent. |
| **Offline practice editor** | Insert example text, edit it and try supported template variables. The preview cannot upload, save or download a real document. |
| **Offline PDF simulation** | Open a fictional one-page document. The viewer does not read or display the original file. |
| **Offline map simulation** | Zoom and select a point on fictional streets. The map uses no live tiles or device location. |
| **Offline report simulation** | Switch between example figures. The chart has no connection to a reporting service. |

These substitutes cover recognised React chat frames, the ONLYOFFICE React editor, React PDF (`react-pdf`), React Map GL with Mapbox and Power BI React embeds. A visible unsupported frame displays **External content unavailable offline** and the walkthrough flags that screen. Check the controls you need before recording, even if the walkthrough reports zero unmapped requests.

An application can link up to 4,096 files within 8 MiB. Supported assets include inline image data in CSS and small lookup tables of two- or three-letter uppercase codes. An unavailable image can appear as a placeholder. Missing configuration can use fictional values for recognised settings. Verify branding, permissions and business rules before recording.

A successful startup only verifies that a frame was returned. Dynamic routes, excluded files, unsupported packages and unrecognised service calls can still prevent a journey from working. The report cannot certify the entire application.

Choose **Save findings** separately if you want to replace the project analysis. Review the impact on existing journeys before confirming. Startup images and response choices are excluded from saved findings.

## Analyse and save the results

Open **Projects** in the application workspace and select the connected project. Analysis and import require an assigned developer with `jobs.write`. An administrator who also does this work needs the same workspace access.

Choose **Analyse repository** or **Refresh analysis**. If you also administer this tenant and a PAT is saved, the backend uses it for the connected commit. You can choose **Use a different PAT once**. If Projects shows **Choose repository access**, check that the same Microsoft account has both tenant administrator rights and a **DEVELOPER** membership with write access to this project. The workspace display name does not grant administrator rights. In **Administration ? Memberships**, an authorised administrator can add the existing tenant administrator to the workspace and assign the project. Sign in with that account and reopen the project. If the tenant administrator sees **No PAT is saved**, use **Manage connection ? Add PAT** and then **Reload latest** in Projects. Other developers can choose **Use a one-time PAT** for a single **Code (Read)** download, or open existing findings without a token. Choose **Start analysis** to download a ZIP of the displayed commit to the local API. Your browser analyses selected JavaScript and TypeScript files and the root `package.json`. This step does not install dependencies, run the application, send source to an AI service or publish a lesson.

Expand **Analysis details** to review dependencies, modules, routes, forms and tests. The section starts collapsed after analysis or import. You can choose **Preview feature discovery** without opening it. Expand **Review source references** to inspect the relative file paths, line numbers, short screen labels, field names, test descriptions and API paths. The analyser recognises supported static React and TypeScript patterns. Computed routes and dynamically generated labels may be missing. New analyses keep every supported reference from the files inspected. Search large lists and move through them 40 at a time. Older sampled reports keep their original references until you refresh.

Choose **Preview feature discovery** to inspect the new suggestions and download a journey before saving anything. **Download existing journeys before replacing findings. Saving a replacement clears the previous drafts.** If a report exceeds the 13 MiB storage limit after encoding, you can still preview it locally and download a copy.

Check that your organisation permits sharing these details with project developers and administrators before saving. Do not save sensitive labels or enter customer data in a draft. Choose **Save findings** to keep the summary with the project. Choose **Download report** to keep a JSON copy. Store it securely because it includes organisation, project, repository and module names.

## Import a downloaded report

1. Open the connected project under **Projects** in the workspace.
2. Under **Import report**, choose the downloaded `repository-analysis.json` file (up to 32 MiB).
3. The repository, branch and commit must match the saved connection. SimuRepo also checks the organisation and Azure project when included in the file. Verify these yourself for older downloads.
4. Review the findings and choose **Save findings**. Replacing findings clears saved journey drafts. Download copies before confirming.

Import works without Azure access. SimuRepo checks the report format and counts. It cannot verify a downloaded report against Azure DevOps. Use reports from a trusted source.

## Reopen the project

In the workspace, developers assigned to the project with `jobs.read` or `jobs.write` can open **Projects**, select the project and expand **View findings** in the Azure DevOps section. The saved branch and commit describe the snapshot at the time it was saved. No PAT is needed to view or download it.

**Recording unavailable** refers to the recording setup. Recording requires an approved source, a registered release and a compatible runner. An imported report or saved connection alone cannot start a recording.

To check for a newer commit, open **Administration**, **Projects**, **Manage connection**, then **Update connection**. For a tenant administrator with a saved PAT, this loads branches and commits directly. No files are downloaded. Without a saved PAT, enter a Code (Read) PAT and choose **Browse projects**. Review the branch and commit before choosing **Save connection**. Replacing the snapshot clears findings and saved journeys. Choose **Cancel update** to keep the current snapshot.

## Discover training opportunities

1. In workspace Projects, open a saved report and choose **Continue to feature discovery**. No PAT is required. Discovery temporarily hides the project settings. After closing it, choose **Show recording settings** to check the recording source, release and runner.
2. In **Feature**, search for an area and select its card. SimuRepo groups matching folder names across apps, packages and libraries. Select **Include supporting modules** to see shared code and other modules that might lack user screens.
3. In **Task**, select a saved journey to rehearse or use **Find a task** to search by task, scenario, role, permission or confidence. Each card groups related paths. For example, a sales feature with a new order folder may suggest **Sales / Create order**. Choose a card to open **Path**. Use **Journey path** to compare available alternatives. Searching keeps your edits. Selecting another task or path replaces them.
   - Expand **Task evidence** to see related references from across the feature. Expand **Path evidence** for the selected path. Check those file names and line numbers for the starting screen, actions and final assertion.
   - Expand **Technical tests** to search individual test names and file paths. Some tests cover only one control. They can help explain a task without establishing a sequence.
   - An **Outline** means the folder suggests a task but the analyser could not establish its steps. Confirm the order and result yourself. Folder names alone cannot raise confidence. Review success, rejection, validation and access denied separately. Role and permission hints describe source clues only. Verify them with an authorised user.
   - **Medium confidence** means the analyser matched an ordered test to controls and found a final visible assertion. It can follow static route declarations, component names and internal links across files in the feature.
   - **Low confidence** covers isolated controls, unresolved steps, ambiguous matches and missing outcomes. A shared word in a test title cannot confirm a workflow. Branches, custom helpers and dynamic navigation may leave gaps. Check the order and result in the actual app before recording.
4. Choose **Next to editor** to edit the title, ordered steps and learner outcome. **Earlier steps** and **Later steps** show three instructions at a time. Back keeps your edits when you return to the same feature, task and path. Drafts hold up to 12 steps and 64 references. Split longer tasks into smaller journeys and check any omitted evidence in the feature list. Use synthetic examples. Choose **Next to review** when all fields are complete.
5. In **Review**, check the entire journey, then save it or choose **Download journey** to keep a text copy before closing discovery. In workspace Projects, users who also have permission to create requests can choose **Prepare training request**. Review the prefilled title, outcome and project, then choose an audience, deadline and reviewer. Only **Submit request** creates the request.

## Check the journey path

Tasks with the same name in the same section share a card. Use **Journey path** to compare entry screens. **Ordered test** shows a sequence supported by a test. **Linked screens** follows explicit routes and can include required fields and a single forward action on the next screen. Tracing stops at ambiguous branches and repeated screens. Check optional fields, permissions and the visible result yourself.

Existing reports can use links already captured. To capture additional simple named navigation handlers, preview a fresh analysis. Download your drafts before replacing findings because saving a replacement clears them.

## Check fields in a form

SimuRepo follows uniquely named components inside the selected feature, including nested controls in shared files. New analyses recognise common dropdowns, date pickers, switches, registered inputs and form controllers. When a form repeats one control for a configuration list, the analyser can read literal labels from up to 256 rows in a local constant or a named constant imported directly by relative path. It also recognises labels attached to a wrapped control. Several fields can point to the same line because they share one template. Check them against the visible form. Runtime data, translated labels, indirect imports and larger lists may be missing.

A simple submit handler can link a form to the next screen. A link does not prove that submission succeeded.

- **Required** indicates a static rule. If a required field is missing from the suggestion, expand **Selected controls omitted** and insert it. If it was never selected, use **Revise selection** first.
- **Conditional** means the control may only appear on one branch. Check when it appears before including it. **Optional** indicates an explicit false requirement. Without a rule, the requirement is unknown.
- **Conditional requirement** and **format check** indicate rules to verify in the application. Practice does not execute application rules.

If no fields appear, check for custom widgets, data-driven forms or components from another feature. Add missing instructions manually. Existing reports can reuse captured component links. To capture additional controls, choose **Refresh analysis** and **Preview feature discovery**. Download existing drafts before saving replacement findings.

## Draft with local AI

In the Windows development portal, open a business task and choose **Draft with local AI**. You can try this in the analysis preview before replacing saved findings. A model must be installed on the computer running the portal. If it is unavailable, the manual editor still works.

If **Journey form** appears, check the selected form or choose one. SimuRepo uses folder and file names to separate related forms. Shared navigation outside the form starts unchecked unless linked by the selected route or test. Compare component names and line numbers when buttons have the same label. If a button belongs to an earlier screen, leave it unchecked. Switching forms resets your selection. Check that the suggested form matches the task you want to teach.

Check **Final action**, then choose **Next to controls**. Use **Back to ending** to change the form or final action. If **Review linked steps** appears, the selected controls already have an order from the report. Choose it to review the steps without invoking the model, then go to step 4. Changing the controls can switch you back to local generation.

1. If there is no suggested ending, choose an action you have verified in the application. Test helpers cannot supply the final action. If the ending is missing, use the manual editor. SimuRepo reserves the last step for the selected control. Changing it removes the previous ending from your selection. Select it again if you need it earlier in the journey.
   - Start with the suggested controls or choose **Clear other controls** to keep only the ending. **Find a control** searches eligible labels and component names for the task. Filtering keeps your selection. **Reset selection** restores the suggested controls and ending.
   - Select between 2 and 32 controls, including the final action. The initial selection has up to 12. Common exit actions such as Cancel and Retry are excluded. You can include up to ten test titles.
2. Expand **Preview exact data for local AI**. Check the title, labels and optional test titles for sensitive information. Group numbers distinguish components without sending file names. Only use information your organisation allows you to process. The model receives no raw source files, PATs, form entries or draft edits.
3. Choose **Generate locally**. The portal runs Qwen2.5 1.5B on its own computer. No cloud AI service is contacted. **Stop local AI** cancels the request. One draft runs at a time with a 90 second limit. The model suggests up to 11 preceding steps. SimuRepo keeps the first occurrence of each suggested control and appends your chosen ending.
4. Read each step. Expand the component name for its source file and line. Expand **Selected controls omitted** to insert missing controls before the final action. Use **Up**, **Down** or **Exclude** to adjust earlier steps. To change the ending, choose **Revise selection**, then **Back to ending**, update **Final action** and generate again. References establish that controls exist in the report. They cannot establish which paths a user can actually complete. Only a matching successful test with the same sequence and controls can supply a suggested outcome. Verify the steps and outcome in the application.
5. Choose **Revise selection** to try again, **Discard suggestion** to keep your edits, or **Use this draft** to replace the editor contents. Edit any missing steps. Saving and rehearsal remain separate choices. Nothing is published automatically.

## Preview a simulation before saving

In **Review**, choose **Preview simulation** to try the current draft immediately. This works with a fresh analysis, an imported report or saved findings. You can rehearse without saving findings or creating a shared draft.

1. Use fictional values or choose **Fill sample data**. Complete required fields to continue. Unmatched steps show instructions. The simulation checks basic field requirements and does not run the application's business rules.
2. Compare the result with your learner outcome. **Back to editor** lets you revise your draft at any point.
3. Choose **Return to review** or press Escape to close the simulation. Your edits remain in the open editor. Practice entries and progress are cleared.

### Run a screen from a connected repository

In the local Windows portal, a project Developer with write access can try supported React screens from the saved Azure commit. Use Docker Desktop with the prepared local runner. Only enable this for code you have reviewed and are authorised to run offline. The usual Code (Read) access is sufficient.

1. In **Projects**, open the connection. With saved findings, choose **Enable repository preview** and **Download preview source**. For a new analysis, tick **Enable repository preview** before **Start analysis**. The download alone runs no repository code.
2. Open feature discovery and review a journey. Choose **Preview simulation**, or **Start simulation** for a saved journey. If multiple linked components match, choose the intended file and export.
3. Choose **Run with application** to discover a linked React application without an access file. SimuRepo follows imports from conventional application entry points and navigation components. A single compatible app opens in the offline runner. If several match, choose the intended entry point. A static import match cannot guarantee that a particular route is reachable.
   - **Simulated navigation** appears when no compatible entry point is available. The path uses the project structure and journey title. The last step opens the original selected component. The navigation itself is illustrative.
   - **Run repository screen** opens the selected component directly. Reuse the same preview download for other linked screens.
   - To start from separately installed application menus, choose **Use installed menus** and select the private `.simurepo` file for the matching exercise. Follow the highlighted route through the local application. When the form opens, the runner places the selected repository component inside the installed shell. The menus come from a separately reviewed local build and may differ from the saved revision. Only the approved practice route is enabled. Without an installed exercise, use **Run repository screen**.
4. Use fictional data only. Press Enter or leave a text field to apply changes. Try the original buttons, checkboxes and drop-downs. Local navigation works when the component implements it. The screen cannot verify a live business outcome.
5. Follow the highlighted field. **Next field** keeps a prefilled value or skips an optional field. Use **Previous field** to revise it. Change a fictional record value. Keeping the original values, restoring a previous value or changing only whitespace does not count. If the form has text or choice fields, toggling a checkbox alone is insufficient.
6. Choose **Review changes** to check required fields, browser validation and supported postal formats. Compare the original and proposed values. Choose **Edit entries** to make corrections or **Submit simulation** to create a local confirmation and view the updated fictional record. This action only updates the open preview. No request is submitted to the live application.
7. **Practise again** or **Restart screen** resets the browser and discards the simulated record. **End offline preview** returns to the simulation. Each session lasts up to ten minutes. **Clear preview source** releases the download early. Source stays in memory on the open project for up to one hour and is excluded from saved findings and report downloads.

#### Check screen compatibility

When you select a screen, SimuRepo checks its imports before enabling **Run repository screen**. A warning identifies the first unresolved import or incompatible package version. If the preview download predates an update, choose **Clear preview source**, then enable and download it again.

- Exported JSX and TSX components can use React, React DOM, static relative imports and self-contained CSS. Root `tsconfig.base.json` and `tsconfig.json` can provide exact or wildcard workspace paths. Each screen can use up to 300 files and 8 MiB.
- With the local React 18 UI image installed, SimuRepo checks supported versions from one root Yarn Classic or npm v2/v3 lockfile. The image supplies React and React DOM 18.3.1, Material UI 5.18.0, Emotion React 11.14.0, Emotion Styled 11.14.0 and React Hook Form 7.82.0. Detected form context hooks receive an empty practice form. The same image serves all compatible projects.
- SimuRepo follows the selected exports through shared re-export files. If the notice says **sample component inputs**, the preview supplies empty lists, objects or simple example values for supported TypeScript props. These values can change which controls appear.
- **Offline icons** uses Iconify React 6.0.2 with local icon data. Icons that normally download can be blank. **Services disabled** means supported React Query country and reference lookups use six local country choices, other reads stay idle, Axios requests are rejected locally and toast notifications are suppressed. Recognised address shapes can receive a fictional current address. Country lists and postal checks are examples. Other service-backed lists may be empty. No success message or live submission is guaranteed.
- A successful import check cannot guarantee the component will render. Other libraries, custom providers, required props, remote data and sign-in can still prevent a screen from running. SimuRepo never installs project packages or runs project scripts. Choose another linked screen, continue with the illustrative simulation or use a separately prepared exercise.

### Open a prepared offline screen

In the Windows development portal, a journey with linked source references also offers **Open offline screen** inside **Preview simulation**. This requires Docker Desktop and a separately reviewed screen installed for your local runner. An Azure DevOps connection alone does not prepare a build.

1. Choose **Open offline screen** and select the matching local `.simurepo` file. Keep the file private. It authorises local access to the installed screen. Never paste a PAT here.
2. Check the screen name and build identifier. A local source archive may differ from the connected Azure revision.
3. Some exercises open on a dashboard. Follow the highlighted action and the instruction beside it. If asked to find a record, type the fictional example, press Enter to apply it, then choose **Search**. Select the training record to continue. Only the prepared route is interactive.
4. Use fictional details on the form. Press Enter or leave a text field to apply your entry. When available, use **Back** to revisit the previous step. The application components run in an offline browser. Navigation, service responses and the final action may be simulated. A validation result does not confirm a real submission.
5. Choose **Restart screen** to return to the starting screen with fresh data, or **End offline preview** to return to the draft. Sessions last up to ten minutes.

If the screen cannot open, check Docker Desktop, the project, the linked source and the local file with your organiser. No live application is opened as a fallback.

Download your journey before leaving feature discovery if you want to keep an unsaved copy. Saving replacement findings clears existing journey drafts.

## Save and rehearse a journey

In **Projects**, open a connected project, choose **Continue to feature discovery** and select a feature and task. Choose **Next to editor**, check the steps and outcome, then choose **Next to review**. Keep the screen, field and button labels in your instructions so the simulator can match them to the saved references.

1. As an assigned developer with `jobs.write`, choose **Save journey and continue to simulation**. Each report supports 100 saved drafts with up to 12 steps each. For an existing draft, choose **Rehearse** beside its title.
2. Choose **Start simulation**. Select the named screen where available. Expand **Source references** to see which files and lines informed the preview.
3. Enter fictional values or choose **Fill sample data**. An asterisk marks required fields. Check the values before continuing. Use **Previous** to correct them.
4. Select the simulated action. A saved test may supply a sample message. Compare the result with the learner outcome. Choose **Revise steps** to edit the journey or **Yes, finish practice** to confirm your assessment.
5. Choose **Restart simulation** to clear practice values and begin again. Closing with the close button or Escape also clears progress. Only the saved journey remains.

The preview reconstructs controls from saved references. The layout, sample options and responses are illustrative. Check the actual application before recording. Practice runs locally without executing repository code, contacting application services, saving your entries or creating a recording.

New analyses can recognise text, email, number and date inputs, checkboxes, dropdowns and text areas. Older field references use text inputs. Reports with counts only and steps without matching controls use guided instructions. To capture new references, choose **Refresh analysis** and review the findings. **Download any journeys you want to keep before replacing a report.** Saving replacement findings clears its existing drafts.

## Manage a saved PAT

1. As an administrator of this tenant, open **Administration**, then **Projects** and **Manage connection**.
2. For an existing connection, choose **Add PAT** or **Replace PAT**. Enter a short-lived **Code (Read)** PAT and choose **Save PAT**. SimuRepo checks Azure access on the next manual analysis. Updating only the PAT preserves findings and saved journeys.
3. Choose **Remove saved PAT** to delete the stored credential. To invalidate it at Azure DevOps, open **User settings**, then **Personal access tokens**, select the token and choose **Revoke**. Revoke exposed tokens immediately.

Only assigned tenant administrators can save, replace, remove or reuse the protected token. The application never displays a saved value. Every administrator of the same tenant who also has the required project access can use it for manual analysis. Revoke a departing administrator's grant and rotate their token. Updating the same repository keeps the encrypted PAT. Choose **Change repository** and enter a PAT to browse a different repository.

The local Windows backend uses Windows Data Protection (DPAPI) under the account running the API. Protection is bound to this project and snapshot. Keep the Windows account and database backups secure. Changing the Windows account or machine may require replacing the PAT. This local facility is intended for a trusted development PC.

## Troubleshoot the connection

- **Token creation is unavailable.** Ask your Azure DevOps administrator whether your organisation permits a short-lived PAT with Code (Read).
- **Connection failed.** Recheck the organisation, PAT expiry and Code (Read) scope. Confirm the token owner can open the repository. If the token expired or was revoked, create a replacement with the same minimal scope.
- **Default branch unavailable.** Choose an available branch and save a replacement default if needed. If no branches appear, check that you can read a branch with at least one commit.
- **Connection succeeded but analysis failed.** Check for supported source files. The local connector accepts archives up to 64 MiB compressed and 192 MiB expanded, with up to 8,000 selected files totalling 48 MiB. It skips individual files over 2 MiB. Extra PAT permissions will not change these limits.

[Manage access](manage.md) · [Troubleshooting](help.md) · [Return to the help centre](../README.md)
