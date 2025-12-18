**November 12 - Sprint 2 Standup 2**

**1. What did you work on since the last standup?** 

* Creating the functionality for filtering books based on genre by selecting the category from the dropdown menu under the “Catalogue” page in the navigation bar.
 
**2. What do you commit to next?** 

* Allow for the filtering of books based on price and title.

**3. When do you think you'll be done?** 

* In two or three days. 

**4. Do you have any blockers?** 

* Yes. I faced an obstacle while trying to filter books based on genre. The issue was that I was trying to use the external open library API to sort books by genre since they provide a url to search for books based on category, but using this method conflicts with the purpose of our database since books should be filtered according to whats in our database. So, to resolve this issue I have to add another field in our database and manually enter the genre for each book so our app depends on only one source.
