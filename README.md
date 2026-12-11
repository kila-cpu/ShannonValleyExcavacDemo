# Shannon Valley · Excavac app wireframe

A front-end wireframe of a separate Excavac login for the Shannon Valley app.

- **Sign In**: Employee / Subcontractor / Supplier / **Excavac**
- **Excavac Login**: every employee, each logs in with a PIN (any PIN is accepted in this demo)
- **Home**: clock in, then Walk-Around Check, Daily Job Card and End of Day Sign-Off. Each one unlocks the next.
- **Walk-Around Check**: truck, odometer and hours, a 25-item checklist with remarks for defects, photos and a signature
- **Daily Job Card**: client (or add a new customer), site, work done, start and finish time, photos, a dropped pin for the job location, operator signature and customer name and signature
- **End of Day Sign-Off**: summary of the day, hours, end-of-day truck checks, defects, a declaration and a signature, then clock out

All data is kept in the browser (localStorage). Nothing is sent to a server.

## Run

```
npm start   # serves ./public on $PORT (default 3000)
```

Railway: deploy the repo as is. It runs `npm start` with no dependencies.
