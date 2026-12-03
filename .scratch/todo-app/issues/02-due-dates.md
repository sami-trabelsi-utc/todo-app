# 02: Optional due dates with overdue highlighting

**What to build:** When adding a task, the user can optionally pick a due date. The task row shows the date as a small badge using friendly labels ("Due Today", "Due Tomorrow", or a short date). An incomplete task whose date has passed is clearly marked as overdue; completing it removes that warning. Dates are saved with the task and survive a reload. Tasks saved before this change keep working.

Setting a date happens at creation in this ticket; changing or clearing it afterwards is ticket 03.

**Blocked by:** None (can start immediately).

**Status:** ready-for-agent

- [ ] The add form offers an optional due date alongside the task text
- [ ] A task can still be added with no due date
- [ ] A dated task shows a badge: "Due Today", "Due Tomorrow", or the short date (year included outside the current year)
- [ ] An incomplete task past its due date shows an overdue badge in the danger color
- [ ] Completing an overdue task removes the overdue highlight
- [ ] Due dates survive a page reload
- [ ] Tasks saved before this change still load and behave normally
