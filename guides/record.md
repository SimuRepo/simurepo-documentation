# Request and record a lesson

A request tells the author what to demonstrate. A recording starts only when someone with permission queues the job.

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

If you preselect an independent reviewer, they will receive the recording as soon as it finishes. Changing the project clears the selection. If nobody is available, ask the administrator to check the reviewer’s project access.

Select **Submit request** once. When you see the confirmation, select **Open request**. If the page loses connection, check the list before creating another request.

## Claim a video

Submitting a request puts it in the project's author queue. The requester can open it to see the current video author and progress. SimuRepo sends in-app notifications when someone claims the video, transfers it or hands a draft to the reviewer.

1. As a project Author or Developer, open **Training requests**. Under **Author queue**, select **Available to claim**, choose a project if needed and press **Apply**.
2. Open a request and check its audience, deadline and expected outcome. Choose **Claim video**. You can claim your own request with project Author or Developer access. If you previously selected yourself as reviewer and no draft exists, claiming clears that selection. You can keep the original request.
3. Look for your name under **Video author**. If someone else claimed it first, choose **Refresh request**. Use **My videos** in the author queue to find your own work.

If there is no eligible author, ask a tenant administrator to grant another colleague project access and an author role. If an author loses access, another eligible author can claim the request.

## Transfer a video

The current owner or a project Developer can open **Transfer video**, select another eligible author, enter a reason and choose **Confirm transfer**. Use this for planned absence. Wait for any queued or running recording to finish first. The original author remains credited on existing recordings. Download your local storyboard before transferring. It does not move with the request.

## Plan a video

Open a request you own.

1. Choose **Open storyboard** under **Video plan**. SimuRepo checks the project's saved journeys for the same title and expected outcome. If several match, expand each to compare the steps and choose one.
2. Review the introduction, demonstration and outcome with **Next scene**. If you see **Brief only**, fill in the missing demonstration yourself. Check the steps against the application and use fictional examples.
3. Edit **What to show** and **Caption draft** separately. Use **Move earlier**, **Move later**, **Add scene** or **Remove scene** to adjust the sequence.
4. Choose **Download plan** before leaving or refreshing. Your JSON file contains the scenes and estimated reading times. Edits stay in this tab and are lost when you leave.

Claiming and planning do not start a recording. The captions are drafts. Their timings have not been measured against footage.

## Start a recording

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
