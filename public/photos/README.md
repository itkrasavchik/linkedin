# Candidate photos

Drop each person's photo here, named exactly by their slug + extension,
then add the `photo` field to that candidate in `src/data/candidates.ts`.

Slugs (file name to use):

- paul-kulinovich.jpg
- denis-volkov.jpg
- george-korolev.jpg
- vladislav-pustobaev.jpg
- egor-zrobko.jpg
- gene-ustin.jpg
- olga-barkhatova.jpg
- stanislav-grishaev.jpg

Example — after adding `paul-kulinovich.jpg`, set in candidates.ts:

    photo: "/photos/paul-kulinovich.jpg",

If no `photo` is set, the site shows a colored avatar with the person's initials.
