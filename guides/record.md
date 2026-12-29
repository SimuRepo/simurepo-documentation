# Request and record a lesson

A request tells the author what to demonstrate. You can rehearse a supported application locally, then start a take yourself. The separate pilot workflow lets you queue a configured recording for review.

## Try guided practice on a prepared computer

If your organiser has installed the local practice runner, open **Start-Guided-Practice.bat** in its folder. This separate exercise uses the fictional Harbour Motor app. Only the guided controls respond. Your connected project and saved journeys stay unchanged.

1. Choose **Broker**, then **View policies** and **Open policy**.
2. Choose **Change vehicle**. Try **Submit amendment** with the field empty to see the required-field check.
3. Select **Volvo XC60** and choose **Submit amendment**. Look for **Pending review**.
4. Choose **Restart** to clear your attempt or **End practice** to close the session.

The session lasts up to ten minutes. It saves no recording or progress. If the offline environment cannot start, ask your organiser to check Docker Desktop and the prepared practice image.

## Write a request

Open **Training requests** and choose **New training request**. Start with the outcome a learner should be able to recognise.

| Field | Example |
|---|---|
| Title | Refer a vehicle amendment for underwriting |
| Audience | Insurance brokers |
| Deadline | Choose a future date that allows time for review |
| Expected outcome | The broker sees a referral. The underwriter accepts it. The broker returns and sees the amended vehicle. |
| Project | Vehicle amendments |
| Reviewer | Leave **Choose at submission** selected to decide later. |

For queued jobs, a preselected independent reviewer receives the recording when it finishes. Changing the project clears the selection. If nobody is available, ask the administrator to check the reviewer’s project access.

Select **Submit request** once. When you see the confirmation, select **Open request**. If the page loses connection, check the list before creating another request.

## Claim a video

Submitting a request puts it in the project's author queue. The requester can open it to see the current video author and progress. SimuRepo sends in-app notifications when someone claims the video, transfers it or hands a draft to the reviewer.

1. As a project Author or Developer, open **Training requests**. Under **Author queue**, select **Available to claim**, choose a project if needed and press **Apply**.
2. Open a request and check its audience, deadline and expected outcome. Choose **Claim video**. You can claim your own request with project Author or Developer access. If you previously selected yourself as reviewer and no draft exists, claiming clears that selection. You can keep the original request.
3. Look for your name under **Video author**. If someone else claimed it first, choose **Refresh request**. Use **My videos** in the author queue to find your own work.

If there is no eligible author, ask a tenant administrator to grant another colleague project access and an author role. If an author loses access, another eligible author can claim the request.

## Transfer a video

The current owner or a project Developer can open **Transfer video**, select another eligible author, enter a reason and choose **Confirm transfer**. Use this for planned absence. Wait for any queued or running recording to finish first. The original author remains credited on existing recordings. Save your plan before transferring. The new author can resume the saved revisions. Download local footage separately before leaving.

## Plan a video

Open a request you own.

1. Choose **Open storyboard** under **Video plan**. SimuRepo checks the project's saved journeys for the same title and expected outcome. If several match, expand each to compare the steps and choose one. If there is no exact match, review any suggestions from saved project analysis and choose a path or **Use brief only**.
2. Review the introduction, demonstration and outcome with **Next scene**. If you see **Brief only**, fill in the missing demonstration yourself. Check the steps against the application and use fictional examples.
3. Edit **What to show** and **Caption draft** separately. Use **Move earlier**, **Move later**, **Add scene** or **Remove scene** to adjust the sequence.
4. Name the scenario and choose **Save plan**. Reopen the request through **My videos** to continue. Use **Compare revision** to check an earlier version. **Download plan** saves a JSON copy with estimated reading times.
5. If a save conflicts, download your changes before choosing **Reload saved plan**. Reapply the edits you want to keep. If the source changed, check every scene against the new revision before confirming and saving. If the portal says **Local draft only**, download your plan before leaving.

Claiming and planning do not start a recording. The captions are drafts. Their timings have not been measured against footage.

## Rehearse an application locally

You need project Developer access as well as ownership, an approved Azure DevOps revision and a prepared Docker runner on the local machine. Use only a repository approved for offline rehearsal with fictional data. Never enter personal details or live sign-in credentials in the application.

1. Save your plan, then choose **Rehearse application**. Check the repository and commit.
2. SimuRepo checks your access and loads the approved revision using the saved connection when available. If prompted, enter your own authorised [read token](azure-devops.md) and choose **Continue with token**.
3. SimuRepo selects the host application and prepares the journey from the request, storyboard and linked files. Choose a fictional role if offered. **Operator** can edit example records and **Observer** can read them. If **Application role** appears, choose the role whose menu you want to demonstrate. This uses labels detected in the app and has no effect on real access. If **Fictional module access** appears, select the module whose membership you want to simulate. This is an offline example and changes no real account. Under **Start rehearsal at**, keep **Application home** or select a local section included in your journey. Choose **Launch rehearsal**.
4. Try the menus and dialogs while the status says **Rehearsal / camera off**. Click inside the app. Use **Tab**, arrow keys and Enter for options. To fill a field, click it, choose a fictional value and press **Fill focused field**. Use **Refresh view** for delayed changes. **Reset application** starts fresh.

### Reuse a project preview

In **Projects**, open the interactive preview of a full application and choose **Use for rehearsal**, then **End preview**. From your claimed request, open the saved plan and choose **Rehearse application**. SimuRepo rechecks access and loads the same entry, application role, module selection, starting section and fictional data settings for the same revision. It starts a fresh application. Navigation and example edits are reset. Settings expire with the preview approval and are lost on reload or sign-out.

Choose **Full screen** in rehearsal to keep recording controls visible while you navigate. Check the runtime counts before starting a take. Supported local reads can return fictional rows based on how the application uses the response. Missing data and blocked calls may still affect the result. The counters contain no request addresses or values. Choosing **Start recording** is always a separate step.

### Focus on one journey

If a screen is missing or the wrong app opens, use **Advanced setup** to change **Application entry** or **Journey modules**. Choose **All modules** to check the complete application, or **Focus on this journey** to restore automatic module selection. Review the result before recording.

For supported React i18next applications, **repository translations** means a single compatible English dictionary was found in the approved revision. If labels appear as keys, check the dictionary and package versions before recording.

The application still loads its own startup code. A required startup dependency can block every journey. An excluded route is unavailable in the focused rehearsal. If you need it, download any take you want to keep, end the session and include that module before launching again.

Expand the compatible package list to see versions identified from the lockfile. If launch is disabled, open **Show all detected issues** when available. Each issue lists a dependency or limitation and the file where SimuRepo detected it. A developer can check the project's lockfile and local modules against the prepared runner. After an update, retrieve the approved revision again. Selecting another entry changes which application you rehearse.

Full application mode supports self-contained React applications with an original JSX or TSX entry, compatible local dependencies and offline data. Lazy routes and federated modules can load from the same approved revision when their import paths and configuration are explicit. Live sign-in, service calls, externally hosted modules and unsupported packages can prevent rehearsal. A component or simulated menu cannot be used in place of the application. If setup fails, check Docker Desktop and close other previews. Ask the project developer about unsupported dependencies.

### Use fictional services

Choose **Operator** for example changes or **Observer** for read-only access to the example service. Under **Fictional data settings**, use the collection name expected by the application. For example, enter `orders` if the application lists records at `/api/orders`. SimuRepo preselects a single detected paginated list. If several are detected, choose one or enter the collection name manually. Otherwise the default is `records`. When several simple paged reads are detected, secondary lists can display a separate read-only example. The selected collection remains the one used for editable records. Supported lists use zero-based paging with `page` and `size` or `pageSize`. The rehearsal simulates text search on fictional rows. A linked screen can also show a separate fictional list when its code uses a supported nested GET route with `pageNumber` and `pageSize`. This list displays a fictional pending or in-progress example and supports text search and status filters. For supported detail routes, selecting a row opens a fictional record with the matching ID. Check that the reference and name match before recording. Other filters, sorting, detail screens and changes to these rows may need separate support. Use fictional information only.

SimuRepo recognises simple typed responses on supported HTTP calls, including relative API client paths, typed arrays and routes with one numeric record ID. It can suggest an example list for an untyped plural path and an example object for a detail path. Check that the returned shape matches the screen. A suggestion cannot establish the real service behaviour. To adjust them, use **Projects** > **Import frontend** > **Start frontend import** and expand **Review API calls**. Start a fresh rehearsal in the same tab after changing a response. Overrides last until reload or sign-out for the same project and revision. An inferred or manually selected write example returns fictional data without saving a change. Do not use a simulated success message as proof that the record was updated. Observer writes stay blocked. Unknown requests cannot reach live services.

The application must use a compatible session, permissions or collection interface. SimuRepo supplies an example identity and record inside the rehearsal. No live credentials are issued. Reset clears example edits. If SimuRepo reports **fictional identity only**, **fictional configuration** or **notifications offline**, check the screens and outcomes you intend to teach. The local session cannot issue live access tokens or receive real notifications. Stop if you see a sign-in page, missing records, placeholder values that change the meaning of the lesson or a blank screen.

After an offline runner update, restart the local launcher and choose **Rehearse application** again. Check the saved revision before launching. If the offline build fails, check the prepared package versions and try a smaller set of modules. If the app stops during rehearsal, check the fictional role, starting section and service requirements. A permissions message inside the app can mean that the example identity lacks required data. Stop and ask the project developer to verify the offline setup before recording. A successful dependency check means the rehearsal can be attempted. Confirm that the application opens and that the task matches the requested outcome before recording.

## Record a local take

1. Choose the scene, then **Start recording**. Select another scene as you move through the task, or **Unplanned action** to explore. The video captures the app page. Form fields are masked. Check the result for any sensitive text elsewhere.
2. Use **Pause** and **Resume** to leave time out of the recording. Choose **Stop recording** within three minutes and 500 actions. The local session expires after ten minutes. Large recordings can reach storage limits sooner.
3. Play the video and choose **Download MP4** and **Download actions**. The action log includes measured times and scene references. Local takes have no automatic captions or review submission.
4. **Discard take** removes the current take. **Retake from start** also resets the application. Both require a new **Start recording**. Download anything you want to keep first. Leaving the session clears temporary footage. Files you already downloaded remain on your computer.

## Queue a pilot recording for review

As the current video author, open the request and find **Generate recording**. Check the scenario and revision, then select **Queue job**. The pilot records the configured vehicle journey. Changing the request text alone does not create a new simulation.

## Submit a draft for review

1. When a recording finishes, open the request and choose **Open draft to choose a reviewer**.
2. Watch the video and check the captions. Open **Lesson editor and review notes**.
3. Choose an **Independent reviewer** and press **Submit for review**. Until then, the recording stays out of the review queue.
4. If no reviewer is available, ask a tenant administrator to grant a different colleague Approver access to the project. Reopen the draft after access is granted.

## Follow progress

| Status | What to do |
|---|---|
| Queued | Wait for an available recorder. Contact the organiser if the queue stops moving. |
| Running | Follow progress in **Generation jobs**. Avoid starting a second job for the same work. |
| Succeeded | Open the recording to check the draft. |
| Draft | Choose a reviewer and submit the recording when ready. |
| Failed or cancelled | Check the explanation. Ask the organiser whether another attempt is appropriate. |

A successful recording still needs an independent [review](review.md) and a separate [publication](publish.md).

[Return to the help centre](../README.md)
