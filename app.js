'use strict';

/* =====================================================================
   Διάδρομος – Treadmill tracker (PWA)
   Όλα τα δεδομένα μένουν στο localStorage της συσκευής.
   ===================================================================== */

const APP_VERSION = '1.4.0';
const STORE_KEY = 'treadmill.v1';
const WALK_RUN_THRESHOLD = 6.5; // km/h

/* ---------------------------- Μεταφράσεις ---------------------------- */
const I18N = {
  el: {
    appTitle: 'Διάδρομος',
    tabNew: 'Νέο', tabHistory: 'Ιστορικό', tabStats: 'Στατιστικά', tabGoals: 'Στόχοι', tabWeight: 'Βάρος',
    titleNew: 'Νέο session', titleEdit: 'Επεξεργασία', titleHistory: 'Ιστορικό', titleStats: 'Στατιστικά',
    titleGoals: 'Στόχοι & Ρεκόρ', titleWeight: 'Βάρος', titleSettings: 'Ρυθμίσεις',
    settings: 'Ρυθμίσεις',
    date: 'Ημερομηνία', speed: 'Ταχύτητα', incline: 'Κλίση', duration: 'Διάρκεια', weight: 'Βάρος', height: 'Ύψος',
    unitMin: 'λεπτά',
    activityType: 'Τύπος', modeAuto: 'Αυτόματο', walk: 'Περπάτημα', run: 'Τρέξιμο',
    autoIs: 'Αυτόματα: {x} (όριο 6,5 km/h)',
    distance: 'Απόσταση', pace: 'Ρυθμός', steps: 'Βήματα', calories: 'Θερμίδες', stride: 'Μήκος βήματος',
    kcalPerMin: 'kcal / λεπτό', time: 'Χρόνος', sessions: 'Sessions', incl: 'Κλίση', spd: 'Ταχύτ.',
    metricDistanceShort: 'Απόσταση', metricKcalShort: 'Θερμίδες', metricMinutes: 'Λεπτά', metricSessions: 'Sessions',
    save: 'Αποθήκευση', saveChanges: 'Αποθήκευση αλλαγών', cancel: 'Ακύρωση', delete: 'Διαγραφή', edit: 'Επεξεργασία', ok: 'OK',
    editingSession: 'Επεξεργάζεσαι ένα αποθηκευμένο session',
    needHeight: 'Συμπλήρωσε το ύψος σου για να υπολογίζονται βήματα και μήκος βήματος.',
    openSettings: 'Ρυθμίσεις',
    needFields: 'Συμπλήρωσε ταχύτητα και διάρκεια.',
    needWeight: 'Συμπλήρωσε βάρος για τον υπολογισμό θερμίδων.',
    invalidDate: 'Διάλεξε ημερομηνία.',
    sessionSaved: 'Το session αποθηκεύτηκε ✓', sessionUpdated: 'Το session ενημερώθηκε ✓', deletedMsg: 'Διαγράφηκε',
    confirmDeleteTitle: 'Διαγραφή session;', confirmDeleteBody: '{x}. Η ενέργεια δεν αναιρείται.',
    historyEmpty: 'Δεν υπάρχουν ακόμα sessions.', historyEmptyHint: 'Ξεκίνα από την καρτέλα «Νέο».',
    filterWeek: 'Εβδομάδα', filterMonth: 'Μήνας', filterAll: 'Όλα',
    charts: 'Γραφήματα', perWeek: 'Ανά εβδομάδα (τελευταίες 12)', perMonth: 'Ανά μήνα (τελευταίοι 12)',
    avgSpeed: 'Μέση ταχύτητα',
    weeklyGoal: 'Εβδομαδιαίος στόχος', monthlyGoal: 'Μηνιαίος στόχος', thisWeek: 'αυτή την εβδομάδα', thisMonth: 'αυτόν τον μήνα',
    goalMetric: 'Μετρική', goalTarget: 'Στόχος', goalDone: 'Ο στόχος επιτεύχθηκε! 🎉', goalLeft: 'Απομένουν {x}',
    goalNone: 'Όρισε στόχο για να δεις την πρόοδό σου.', goalSaved: 'Ο στόχος αποθηκεύτηκε',
    currentStreak: 'Τρέχουσα σειρά ημερών', bestStreak: 'Καλύτερη σειρά ημερών',
    records: 'Προσωπικά ρεκόρ', recDistance: 'Μεγαλύτερη απόσταση', recKcal: 'Περισσότερες θερμίδες', recDuration: 'Μεγαλύτερη διάρκεια',
    noRecords: 'Τα ρεκόρ σου θα εμφανιστούν εδώ μετά το πρώτο session.',
    newRecordTitle: 'Νέο προσωπικό ρεκόρ! 🏆', newRecordBody: 'Μόλις έσπασες:', prevWas: 'προηγούμενο {x}',
    weightLog: 'Καταγραφή βάρους', addWeight: 'Καταγραφή', weightSaved: 'Το βάρος καταγράφηκε ✓',
    currentW: 'Τρέχον', firstW: 'Πρώτη καταγραφή', changeW: 'Διαφορά από την πρώτη', weightHistory: 'Ιστορικό βάρους',
    fromSession: 'από session', manualEntry: 'καταγραφή', weightEmpty: 'Δεν υπάρχουν ακόμα καταγραφές βάρους.',
    confirmDeleteWeightTitle: 'Διαγραφή καταγραφής;', invalidWeight: 'Βάλε έγκυρο βάρος.',
    weightSessionNote: 'Οι τιμές «από session» διορθώνονται ή διαγράφονται από το Ιστορικό.',
    profile: 'Προφίλ', profileSaved: 'Το προφίλ αποθηκεύτηκε ✓', language: 'Γλώσσα',
    backup: 'Αντίγραφο ασφαλείας', backupHint: 'Κράτα τακτικά αντίγραφο: τα δεδομένα υπάρχουν μόνο σε αυτή τη συσκευή.',
    exportJson: 'Εξαγωγή σε JSON', importJson: 'Εισαγωγή από JSON',
    importConfirmTitle: 'Εισαγωγή δεδομένων;', importConfirmBody: 'Το αρχείο έχει {x} sessions. Θα αντικαταστήσει ΟΛΑ τα τρέχοντα δεδομένα.',
    importDone: 'Τα δεδομένα εισήχθησαν ✓', importBad: 'Μη έγκυρο αρχείο backup', exportDone: 'Το αρχείο δημιουργήθηκε',
    demoData: 'Δοκιμαστικά δεδομένα', demoBanner: 'Βλέπεις δοκιμαστικά δεδομένα.', demoDelete: 'Διαγραφή δοκιμαστικών',
    demoLoad: 'Φόρτωση δοκιμαστικών', demoLoaded: 'Φορτώθηκαν δοκιμαστικά δεδομένα', demoDeleted: 'Τα δοκιμαστικά δεδομένα διαγράφηκαν',
    demoNone: 'Δεν υπάρχουν δοκιμαστικά δεδομένα', demoConfirmTitle: 'Διαγραφή δοκιμαστικών δεδομένων;',
    demoConfirmBody: 'Θα διαγραφούν μόνο τα δοκιμαστικά. Ό,τι έχεις καταχωρίσει εσύ μένει.',
    deleteAll: 'Διαγραφή όλων των δεδομένων', deleteAllTitle: 'Διαγραφή ΟΛΩΝ;',
    deleteAllBody: 'Θα σβηστούν όλα τα sessions, οι καταγραφές βάρους, οι στόχοι και το προφίλ. Κάνε πρώτα εξαγωγή αν θέλεις αντίγραφο.',
    allDeleted: 'Όλα τα δεδομένα διαγράφηκαν',
    localOnly: 'Τα δεδομένα αποθηκεύονται μόνο τοπικά σε αυτή τη συσκευή.',
    hShort: 'ώ', minShort: 'λ', secShort: 'δ', minUnit: 'λεπ.', perKm: '/km', today: 'Σήμερα', yesterday: 'Χθες',
    stepsUnit: 'βήματα',
    tabProfile: 'Προφίλ', titleProfile: 'Το προφίλ μου', openProfile: 'Προφίλ',
    myDetails: 'Τα στοιχεία μου', sex: 'Φύλο', male: 'Άνδρας', female: 'Γυναίκα', birthYear: 'Έτος γέννησης',
    targetWeight: 'Στόχος βάρους', myNumbers: 'Οι αριθμοί μου',
    bmi: 'ΔΜΣ (BMI)', bmr: 'Βασικός μεταβολισμός', age: 'Ηλικία', yearsUnit: 'ετών', perDayLower: 'ανά ημέρα, σε ηρεμία',
    toTarget: 'Μέχρι τον στόχο', toLose: 'να χάσεις', toGain: 'να πάρεις', targetReached: 'Στον στόχο! 🎉',
    strideWalk: 'Βήμα περπατήματος', strideRun: 'Βήμα τρεξίματος',
    bmiUnder: 'λιποβαρής', bmiNormal: 'φυσιολογικό', bmiOver: 'υπέρβαρος', bmiObese: 'παχυσαρκία',
    needForBmr: 'θέλει φύλο & έτος γέννησης',
    profileHint: 'Ενδεικτικές τιμές. Ο βασικός μεταβολισμός βγαίνει με τον τύπο Mifflin-St Jeor. Το ύψος δίνει βήματα και μήκος βήματος, το βάρος τις θερμίδες.',
    filterDay: 'Ημέρα', perDay: 'Ανά ημέρα (τελευταίες 14)', perDayHint: 'Πάτα μια μπάρα για να δεις εκείνη την ημέρα.',
    dailyGoal: 'Ημερήσιος στόχος', todayLower: 'σήμερα', dayEmpty: 'Κανένα session αυτή την ημέρα.',
    autoSteps: 'Αυτόματα βήματα (GitHub)',
    autoStepsHint: 'Ένας αυτοματισμός στο iPhone στέλνει τα βήματα του Health σε ιδιωτικό repo και η εφαρμογή τα διαβάζει μόνη της όταν ανοίγει.',
    syncRepo: 'Repo (χρήστης/όνομα)', syncToken: 'Κλειδί GitHub (token)', syncSave: 'Αποθήκευση & συγχρονισμός', syncNow: '🔄 Συγχρονισμός τώρα',
    syncNeedSetup: 'Βάλε πρώτα repo και κλειδί στις Ρυθμίσεις.', syncOffline: 'Δεν υπάρχει σύνδεση.',
    syncBadToken: 'Το κλειδί δεν δουλεύει (έληξε ή λάθος).', syncNotFound: 'Δεν βρέθηκε το repo/issue ή το κλειδί δεν έχει πρόσβαση.',
    syncDone: '👣 Ήρθαν νέα βήματα ({x} ημέρες)', syncNothing: 'Όλα ενημερωμένα ✓',
    copyForShortcut: 'Για τη Συντόμευση (ενέργεια «Λήψη περιεχομένων URL»):', copyUrl: '📋 Αντιγραφή URL', copyAuth: '📋 Αντιγραφή τιμής Authorization',
    copied: 'Αντιγράφηκε ✓', copyFailed: 'Δεν έγινε αντιγραφή.',
    syncLast: 'Τελευταίος συγχρονισμός: {x}', syncNever: 'Δεν έχει γίνει ακόμα συγχρονισμός.', syncOff: 'Αυτόματα βήματα: ανενεργά (δες Ρυθμίσεις).',
    dailySteps: 'Όλα τα βήματα 👣', fromHealth: 'από Health', pasteSteps: '📋 Επικόλληση', stepsManual: '✏️ Με το χέρι',
    last14Days: 'Τελευταίες 14 ημέρες.', stepsHelp: 'Πώς στήνω τα αυτόματα βήματα;',
    stepsTotal: 'Σύνολο', stepsAvg: 'Μέσος όρος / ημέρα', stepsDaysRec: 'ημέρες με καταγραφή: {x}',
    stepsNone: 'Δεν έχει καταγραφεί', stepsTreadmill: 'Στον διάδρομο: {x}', stepsDay: 'Σύνολο ημέρας', treadmillSteps: 'Βήματα διαδρόμου', stepsAllDay: 'Βήματα (όλη η μέρα)',
    stepsGoalHint: 'Μετράνε όλα τα βήματα της ημέρας από το Health (μαζί με τον διάδρομο). Όπου δεν υπάρχουν, μόνο του διαδρόμου.',
    stepsSaved: '👣 Αποθηκεύτηκαν: {x}', stepsDeleted: 'Τα βήματα της ημέρας σβήστηκαν',
    pasteFailed: 'Δεν βρήκα αριθμό βημάτων στο πρόχειρο. Γράψ\' τον με το χέρι.',
    stepsFor: 'Βήματα · {x}', stepsEditHint: 'Άφησέ το κενό για να σβήσεις την καταγραφή.', stepsInvalid: 'Μη έγκυρος αριθμός βημάτων.',
    stepsHelpTitle: 'Βήματα από το Health',
    stepsHelpBody: 'Στήσιμο μία φορά, μετά όλα γίνονται μόνα τους:<ol>' +
      '<li>Ρυθμίσεις αυτής της εφαρμογής: επικόλλησε το κλειδί → <b>Αποθήκευση</b>.</li>' +
      '<li>Συντομεύσεις → <b>+</b> → όνομα <b>Βήματα Sync</b>, με 3 ενέργειες:<br>' +
      '① <b>Εύρεση δειγμάτων Υγείας</b>: Τύπος <b>Βήματα</b>, φίλτρο <b>Ημερομηνία έναρξης → είναι σήμερα</b>.<br>' +
      '② <b>Υπολογισμός στατιστικών</b> → <b>Άθροισμα</b>.<br>' +
      '③ <b>Λήψη περιεχομένων URL</b>: URL = «Αντιγραφή URL» · <b>POST</b> · Κεφαλίδα <code>Authorization</code> = «Αντιγραφή τιμής Authorization» · Σώμα <b>JSON</b>: <code>body</code> (Κείμενο) = μεταβλητή <b>Στατιστικά</b>.</li>' +
      '<li>Αυτοματισμός → <b>+</b> → <b>Εφαρμογή</b> → διάλεξε όσες ανοίγεις συχνά (π.χ. Viber, WhatsApp, Instagram, Safari, Υγεία) → <b>Ανοίγει</b> → <b>Άμεση εκτέλεση</b> → <b>Εκτέλεση συντόμευσης: Βήματα Sync</b>.</li>' +
      '<li>Ακόμα ένας: <b>Ώρα της ημέρας 23:59</b>, Καθημερινά → <b>Άμεση εκτέλεση</b> → ίδια συντόμευση.</li></ol>' +
      '<p>Η ημέρα μετράει 00:00–23:59. Η εφαρμογή παίρνει τα νέα βήματα κάθε φορά που την ανοίγεις και κρατά τη μεγαλύτερη τιμή της ημέρας.</p>'
  },
  en: {
    appTitle: 'Treadmill',
    tabNew: 'New', tabHistory: 'History', tabStats: 'Stats', tabGoals: 'Goals', tabWeight: 'Weight',
    titleNew: 'New session', titleEdit: 'Edit session', titleHistory: 'History', titleStats: 'Statistics',
    titleGoals: 'Goals & Records', titleWeight: 'Weight', titleSettings: 'Settings',
    settings: 'Settings',
    date: 'Date', speed: 'Speed', incline: 'Incline', duration: 'Duration', weight: 'Weight', height: 'Height',
    unitMin: 'minutes',
    activityType: 'Type', modeAuto: 'Auto', walk: 'Walking', run: 'Running',
    autoIs: 'Auto: {x} (threshold 6.5 km/h)',
    distance: 'Distance', pace: 'Pace', steps: 'Steps', calories: 'Calories', stride: 'Stride length',
    kcalPerMin: 'kcal / minute', time: 'Time', sessions: 'Sessions', incl: 'Incline', spd: 'Speed',
    metricDistanceShort: 'Distance', metricKcalShort: 'Calories', metricMinutes: 'Minutes', metricSessions: 'Sessions',
    save: 'Save', saveChanges: 'Save changes', cancel: 'Cancel', delete: 'Delete', edit: 'Edit', ok: 'OK',
    editingSession: 'You are editing a saved session',
    needHeight: 'Enter your height to calculate steps and stride length.',
    openSettings: 'Settings',
    needFields: 'Enter speed and duration.',
    needWeight: 'Enter your weight to calculate calories.',
    invalidDate: 'Pick a date.',
    sessionSaved: 'Session saved ✓', sessionUpdated: 'Session updated ✓', deletedMsg: 'Deleted',
    confirmDeleteTitle: 'Delete session?', confirmDeleteBody: '{x}. This cannot be undone.',
    historyEmpty: 'No sessions yet.', historyEmptyHint: 'Start from the “New” tab.',
    filterWeek: 'Week', filterMonth: 'Month', filterAll: 'All',
    charts: 'Charts', perWeek: 'Per week (last 12)', perMonth: 'Per month (last 12)',
    avgSpeed: 'Average speed',
    weeklyGoal: 'Weekly goal', monthlyGoal: 'Monthly goal', thisWeek: 'this week', thisMonth: 'this month',
    goalMetric: 'Metric', goalTarget: 'Target', goalDone: 'Goal reached! 🎉', goalLeft: '{x} to go',
    goalNone: 'Set a target to track your progress.', goalSaved: 'Goal saved',
    currentStreak: 'Current day streak', bestStreak: 'Best day streak',
    records: 'Personal records', recDistance: 'Longest distance', recKcal: 'Most calories', recDuration: 'Longest duration',
    noRecords: 'Your records will appear here after your first session.',
    newRecordTitle: 'New personal record! 🏆', newRecordBody: 'You just beat:', prevWas: 'previous {x}',
    weightLog: 'Log weight', addWeight: 'Log', weightSaved: 'Weight logged ✓',
    currentW: 'Current', firstW: 'First entry', changeW: 'Change since first', weightHistory: 'Weight history',
    fromSession: 'from session', manualEntry: 'entry', weightEmpty: 'No weight entries yet.',
    confirmDeleteWeightTitle: 'Delete entry?', invalidWeight: 'Enter a valid weight.',
    weightSessionNote: 'Values “from session” are edited or deleted from History.',
    profile: 'Profile', profileSaved: 'Profile saved ✓', language: 'Language',
    backup: 'Backup', backupHint: 'Back up regularly: your data lives only on this device.',
    exportJson: 'Export to JSON', importJson: 'Import from JSON',
    importConfirmTitle: 'Import data?', importConfirmBody: 'The file has {x} sessions. It will replace ALL current data.',
    importDone: 'Data imported ✓', importBad: 'Invalid backup file', exportDone: 'Backup file created',
    demoData: 'Demo data', demoBanner: 'You are viewing demo data.', demoDelete: 'Delete demo data',
    demoLoad: 'Load demo data', demoLoaded: 'Demo data loaded', demoDeleted: 'Demo data deleted',
    demoNone: 'There is no demo data', demoConfirmTitle: 'Delete demo data?',
    demoConfirmBody: 'Only the demo entries are removed. Anything you entered stays.',
    deleteAll: 'Delete all data', deleteAllTitle: 'Delete EVERYTHING?',
    deleteAllBody: 'All sessions, weight entries, goals and profile will be erased. Export first if you want a backup.',
    allDeleted: 'All data deleted',
    localOnly: 'Data is stored only locally on this device.',
    hShort: 'h', minShort: 'm', secShort: 's', minUnit: 'min', perKm: '/km', today: 'Today', yesterday: 'Yesterday',
    stepsUnit: 'steps',
    tabProfile: 'Profile', titleProfile: 'My profile', openProfile: 'Profile',
    myDetails: 'My details', sex: 'Sex', male: 'Male', female: 'Female', birthYear: 'Year of birth',
    targetWeight: 'Target weight', myNumbers: 'My numbers',
    bmi: 'BMI', bmr: 'Basal metabolic rate', age: 'Age', yearsUnit: 'yrs', perDayLower: 'per day, at rest',
    toTarget: 'To target', toLose: 'to lose', toGain: 'to gain', targetReached: 'On target! 🎉',
    strideWalk: 'Walking stride', strideRun: 'Running stride',
    bmiUnder: 'underweight', bmiNormal: 'normal', bmiOver: 'overweight', bmiObese: 'obese',
    needForBmr: 'needs sex & year of birth',
    profileHint: 'Indicative values. BMR uses the Mifflin-St Jeor formula. Height drives steps and stride length, weight drives calories.',
    filterDay: 'Day', perDay: 'Per day (last 14)', perDayHint: 'Tap a bar to see that day.',
    dailyGoal: 'Daily goal', todayLower: 'today', dayEmpty: 'No sessions on this day.',
    autoSteps: 'Automatic steps (GitHub)',
    autoStepsHint: 'An iPhone automation sends your Health steps to a private repo and the app reads them by itself when it opens.',
    syncRepo: 'Repo (user/name)', syncToken: 'GitHub key (token)', syncSave: 'Save & sync', syncNow: '🔄 Sync now',
    syncNeedSetup: 'Enter the repo and key in Settings first.', syncOffline: 'No connection.',
    syncBadToken: 'The key does not work (expired or wrong).', syncNotFound: 'Repo/issue not found, or the key has no access.',
    syncDone: '👣 New steps arrived ({x} days)', syncNothing: 'Up to date ✓',
    copyForShortcut: 'For the Shortcut (“Get Contents of URL” action):', copyUrl: '📋 Copy URL', copyAuth: '📋 Copy Authorization value',
    copied: 'Copied ✓', copyFailed: 'Could not copy.',
    syncLast: 'Last sync: {x}', syncNever: 'Not synced yet.', syncOff: 'Automatic steps: off (see Settings).',
    dailySteps: 'All steps 👣', fromHealth: 'from Health', pasteSteps: '📋 Paste', stepsManual: '✏️ Manual',
    last14Days: 'Last 14 days.', stepsHelp: 'How do I set up automatic steps?',
    stepsTotal: 'Total', stepsAvg: 'Average / day', stepsDaysRec: 'days recorded: {x}',
    stepsNone: 'Not recorded', stepsTreadmill: 'On the treadmill: {x}', stepsDay: 'Day total', treadmillSteps: 'Treadmill steps', stepsAllDay: 'Steps (whole day)',
    stepsGoalHint: 'Counts all of the day’s steps from Health (treadmill included). Where missing, treadmill steps only.',
    stepsSaved: '👣 Saved: {x}', stepsDeleted: 'Steps for the day removed',
    pasteFailed: 'No step count found on the clipboard. Type it in instead.',
    stepsFor: 'Steps · {x}', stepsEditHint: 'Leave it empty to remove the entry.', stepsInvalid: 'Invalid step count.',
    stepsHelpTitle: 'Steps from Health',
    stepsHelpBody: 'One-time setup, then everything runs by itself:<ol>' +
      '<li>This app’s Settings: paste the key → <b>Save</b>.</li>' +
      '<li>Shortcuts → <b>+</b> → name it <b>Steps Sync</b>, with 3 actions:<br>' +
      '① <b>Find Health Samples</b>: Type <b>Steps</b>, filter <b>Start Date → is today</b>.<br>' +
      '② <b>Calculate Statistics</b> → <b>Sum</b>.<br>' +
      '③ <b>Get Contents of URL</b>: URL = “Copy URL” · <b>POST</b> · Header <code>Authorization</code> = “Copy Authorization value” · Body <b>JSON</b>: <code>body</code> (Text) = <b>Statistics</b> variable.</li>' +
      '<li>Automation → <b>+</b> → <b>App</b> → pick apps you open often (e.g. Viber, WhatsApp, Instagram, Safari, Health) → <b>Is Opened</b> → <b>Run Immediately</b> → <b>Run Shortcut: Steps Sync</b>.</li>' +
      '<li>One more: <b>Time of Day 23:59</b>, Daily → <b>Run Immediately</b> → same shortcut.</li></ol>' +
      '<p>A day counts 00:00–23:59. The app fetches new steps every time you open it and keeps the highest value of the day.</p>'
  }
};

const METRICS = ['distance', 'kcal', 'steps', 'time', 'sessions'];

/* ---------------------------- Κατάσταση ---------------------------- */
function defaultState() {
  return {
    version: 1,
    profile: { height: null, weight: null, sex: null, birthYear: null, targetWeight: null },
    sessions: [],
    weights: [],
    dailySteps: {}, // { 'YYYY-MM-DD': βήματα ημέρας από το Health }
    goals: {
      daily: { metric: 'distance', target: null },
      weekly: { metric: 'distance', target: null },
      monthly: { metric: 'distance', target: null }
    },
    settings: { lang: 'el', seeded: false },
    // Αυτόματα βήματα: η Συντόμευση του iPhone γράφει σχόλια στο issue, η εφαρμογή τα διαβάζει.
    sync: { repo: 'gmpalex-arch/treadmill-data', issue: 1, token: '', since: null, lastSync: null, lastError: null }
  };
}

function normalize(d) {
  const base = defaultState();
  if (!d || typeof d !== 'object') return base;
  const out = {
    version: 1,
    profile: Object.assign({}, base.profile, d.profile || {}),
    sessions: Array.isArray(d.sessions) ? d.sessions.filter(isValidSession) : [],
    weights: Array.isArray(d.weights) ? d.weights.filter((w) => w && isDateStr(w.date) && num(w.weight) > 0) : [],
    dailySteps: {},
    goals: {
      daily: Object.assign({}, base.goals.daily, (d.goals && d.goals.daily) || {}),
      weekly: Object.assign({}, base.goals.weekly, (d.goals && d.goals.weekly) || {}),
      monthly: Object.assign({}, base.goals.monthly, (d.goals && d.goals.monthly) || {})
    },
    settings: Object.assign({}, base.settings, d.settings || {}),
    sync: Object.assign({}, base.sync, (d.sync && typeof d.sync === 'object') ? d.sync : {})
  };
  out.sessions.forEach((s) => { if (!s.id) s.id = uid(); if (!s.mode) s.mode = 'auto'; });
  out.weights.forEach((w) => { if (!w.id) w.id = uid(); });
  if (d.dailySteps && typeof d.dailySteps === 'object') {
    Object.keys(d.dailySteps).forEach((k) => { const v = Math.round(num(d.dailySteps[k])); if (isDateStr(k) && validSteps(v)) out.dailySteps[k] = v; });
  }
  if (!I18N[out.settings.lang]) out.settings.lang = 'el';
  return out;
}

const validSteps = (v) => Number.isFinite(v) && v >= 0 && v <= 200000;

function isValidSession(s) {
  return s && isDateStr(s.date) && num(s.speed) > 0 && num(s.duration) > 0;
}

function loadState() {
  try {
    const raw = localStorage.getItem(STORE_KEY);
    return raw ? normalize(JSON.parse(raw)) : null;
  } catch (e) { return null; }
}

function persist() {
  try { localStorage.setItem(STORE_KEY, JSON.stringify(state)); }
  catch (e) { toast('⚠️ Storage error'); }
}

/* ---------------------------- Βοηθητικά ---------------------------- */
const $ = (id) => document.getElementById(id);
const pad = (n) => String(n).padStart(2, '0');
const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
const isDateStr = (s) => typeof s === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(s);
function num(v) {
  if (v === null || v === undefined || v === '') return NaN;
  return parseFloat(String(v).replace(',', '.').trim());
}
const toDateStr = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const todayStr = () => toDateStr(new Date());
function parseDate(s) { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); }
function addDays(d, n) { const x = new Date(d.getFullYear(), d.getMonth(), d.getDate()); x.setDate(x.getDate() + n); return x; }
function weekStart(d) { const x = new Date(d.getFullYear(), d.getMonth(), d.getDate()); x.setDate(x.getDate() - ((x.getDay() + 6) % 7)); return x; }
const monthKey = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}`;
const dayDiff = (a, b) => Math.round((parseDate(b) - parseDate(a)) / 86400000);
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

let state = loadState();
const firstRun = !state;
if (!state) state = defaultState();

function t(key, x) {
  const dict = I18N[state.settings.lang] || I18N.el;
  let s = dict[key] !== undefined ? dict[key] : (I18N.el[key] !== undefined ? I18N.el[key] : key);
  if (x !== undefined) s = s.replace('{x}', x);
  return s;
}
const locale = () => (state.settings.lang === 'en' ? 'en-GB' : 'el-GR');
function fmt(n, dec = 0) {
  if (n === null || n === undefined || !isFinite(n)) return '–';
  return new Intl.NumberFormat(locale(), { minimumFractionDigits: dec, maximumFractionDigits: dec }).format(n);
}
function fmtDuration(min) {
  if (!isFinite(min)) return '–';
  const secs = Math.round(min * 60);
  const h = Math.floor(secs / 3600), m = Math.floor((secs % 3600) / 60), s = secs % 60;
  if (h === 0) return s ? `${m}:${pad(s)} ${t('minUnit')}` : `${m} ${t('minUnit')}`;
  return `${h}${t('hShort')} ${pad(m)}${t('minShort')}` + (s ? ` ${pad(s)}${t('secShort')}` : '');
}
function fmtPace(p) {
  if (!p || !isFinite(p)) return '–';
  let m = Math.floor(p), s = Math.round((p - m) * 60);
  if (s === 60) { m += 1; s = 0; }
  return `${m}:${pad(s)}`;
}
function fmtDate(s, opts) {
  return parseDate(s).toLocaleDateString(locale(), opts || { day: 'numeric', month: 'short', year: 'numeric' });
}
function fmtDayHeading(s) {
  const diff = dayDiff(s, todayStr());
  const long = parseDate(s).toLocaleDateString(locale(), { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
  if (diff === 0) return `${t('today')} · ${long}`;
  if (diff === 1) return `${t('yesterday')} · ${long}`;
  return long;
}

/* ---------------------------- Υπολογισμοί ---------------------------- */
function activityType(speed, mode) {
  if (mode === 'walk' || mode === 'run') return mode;
  return speed < WALK_RUN_THRESHOLD ? 'walk' : 'run';
}

/**
 * Υπολογισμοί ενός session.
 * Απόσταση = ταχύτητα × χρόνος, Βήματα = απόσταση ÷ μήκος βήματος,
 * Θερμίδες με εξισώσεις ACSM (v σε m/min, κλίση ως δεκαδικό):
 *   Περπάτημα: VO2 = 0,1·v + 1,8·v·κλίση + 3,5
 *   Τρέξιμο:   VO2 = 0,2·v + 0,9·v·κλίση + 3,5
 *   kcal/λεπτό = VO2 × κιλά ÷ 200
 */
function calc(input) {
  const speed = num(input.speed) || 0;
  const incline = num(input.incline) || 0;
  const duration = num(input.duration) || 0;
  const weight = num(input.weight) || 0;
  const height = num(input.height) || 0;
  const type = activityType(speed, input.mode);

  const distance = speed * duration / 60;
  const pace = distance > 0 ? duration / distance : null;
  const stride = height > 0 ? (height / 100) * (type === 'walk' ? 0.415 : 0.65) : null; // μέτρα
  const steps = stride && distance > 0 ? Math.round(distance * 1000 / stride) : null;
  const v = speed * 1000 / 60;
  const g = incline / 100;
  const vo2 = type === 'walk' ? 0.1 * v + 1.8 * v * g + 3.5 : 0.2 * v + 0.9 * v * g + 3.5;
  const kcalMin = weight > 0 && speed > 0 ? vo2 * weight / 200 : null;
  const kcal = kcalMin !== null ? kcalMin * duration : null;
  return { type, distance, pace, stride, steps, kcal, kcalMin };
}

const sessionHeight = (s) => num(s.height) > 0 ? num(s.height) : num(state.profile.height);
const metricsOf = (s) => calc(Object.assign({}, s, { height: sessionHeight(s) }));

function metricValue(s, metric) {
  const m = metricsOf(s);
  switch (metric) {
    case 'distance': return m.distance || 0;
    case 'kcal': return m.kcal || 0;
    case 'steps': return m.steps || 0;
    case 'time': return num(s.duration) || 0;
    case 'sessions': return 1;
  }
  return 0;
}

function totalsOf(list) {
  const out = { count: list.length, distance: 0, kcal: 0, steps: 0, time: 0 };
  list.forEach((s) => {
    const m = metricsOf(s);
    out.distance += m.distance || 0;
    out.kcal += m.kcal || 0;
    out.steps += m.steps || 0;
    out.time += num(s.duration) || 0;
  });
  return out;
}

function sessionsInRange(from, to) { // from/to: Date (to αποκλειστικό)
  const a = toDateStr(from), b = toDateStr(to);
  return state.sessions.filter((s) => s.date >= a && s.date < b);
}
const daySessions = (date) => state.sessions.filter((s) => s.date === date);
function currentWeekSessions() { const ws = weekStart(new Date()); return sessionsInRange(ws, addDays(ws, 7)); }
function currentMonthSessions() { const k = monthKey(new Date()); return state.sessions.filter((s) => s.date.slice(0, 7) === k); }

function streaks() {
  const days = [...new Set(state.sessions.map((s) => s.date))].filter((d) => d <= todayStr()).sort();
  if (!days.length) return { current: 0, best: 0 };
  let best = 1, run = 1;
  for (let i = 1; i < days.length; i++) {
    run = dayDiff(days[i - 1], days[i]) === 1 ? run + 1 : 1;
    if (run > best) best = run;
  }
  const set = new Set(days);
  let d = new Date();
  if (!set.has(toDateStr(d))) d = addDays(d, -1); // το σερί κρατάει αν δεν έχεις τρέξει ακόμα σήμερα
  let current = 0;
  while (set.has(toDateStr(d))) { current++; d = addDays(d, -1); }
  return { current, best };
}

const RECORD_DEFS = [
  { key: 'distance', label: 'recDistance', icon: '📏', get: (s) => metricsOf(s).distance || 0, show: (v) => `${fmt(v, 2)} km` },
  { key: 'kcal', label: 'recKcal', icon: '🔥', get: (s) => metricsOf(s).kcal || 0, show: (v) => `${fmt(v)} kcal` },
  { key: 'duration', label: 'recDuration', icon: '⏱️', get: (s) => num(s.duration) || 0, show: (v) => fmtDuration(v) }
];

function records(excludeId) {
  const out = {};
  RECORD_DEFS.forEach((def) => {
    let best = null;
    state.sessions.forEach((s) => {
      if (s.id === excludeId) return;
      const v = def.get(s);
      if (v > 0 && (!best || v > best.value || (v === best.value && s.date < best.date))) best = { value: v, date: s.date, id: s.id };
    });
    out[def.key] = best;
  });
  return out;
}

/** Ιστορικό βάρους: χειροκίνητες καταγραφές + βάρος από sessions (μία τιμή ανά ημέρα, προτεραιότητα στη χειροκίνητη). */
function weightSeries() {
  const map = new Map();
  [...state.sessions]
    .sort((a, b) => (a.date + (a.createdAt || '')).localeCompare(b.date + (b.createdAt || '')))
    .forEach((s) => { if (num(s.weight) > 0) map.set(s.date, { date: s.date, weight: num(s.weight), source: 'session', id: s.id, demo: !!s.demo }); });
  state.weights.forEach((w) => map.set(w.date, { date: w.date, weight: num(w.weight), source: 'manual', id: w.id, demo: !!w.demo }));
  return [...map.values()].sort((a, b) => a.date.localeCompare(b.date));
}

/** Ενημέρωση βάρους προφίλ όταν η νέα τιμή είναι η πιο πρόσφατη. */
function maybeUpdateProfileWeight(date, weight) {
  const series = weightSeries();
  const last = series[series.length - 1];
  if (!last || date >= last.date) {
    state.profile.weight = weight;
    clearDemoProfileField('weight');
  }
}

/* ---------------------------- Πλοήγηση ---------------------------- */
let currentView = 'new';
let editingId = null;

function showView(name) {
  currentView = name;
  document.querySelectorAll('.view').forEach((v) => { v.hidden = v.id !== `view-${name}`; });
  document.querySelectorAll('.tab').forEach((b) => b.classList.toggle('active', b.dataset.view === name));
  $('btnSettings').classList.toggle('active', name === 'settings');
  updateTitle();
  renderView(name);
  window.scrollTo(0, 0);
}

function updateTitle() {
  const map = { new: editingId ? 'titleEdit' : 'titleNew', history: 'titleHistory', stats: 'titleStats', goals: 'titleGoals', weight: 'titleWeight', profile: 'titleProfile', settings: 'titleSettings' };
  $('topTitle').textContent = t(map[currentView]);
}

function renderView(name) {
  switch (name) {
    case 'new': renderNew(); break;
    case 'history': renderHistory(); break;
    case 'stats': renderStats(); break;
    case 'goals': renderGoals(); break;
    case 'weight': renderWeight(); break;
    case 'profile': renderProfile(); break;
    case 'settings': renderSettings(); break;
  }
  renderDemoBanner();
}

/* ---------------------------- i18n στο DOM ---------------------------- */
function applyI18n() {
  document.documentElement.lang = state.settings.lang;
  document.querySelectorAll('[data-i18n]').forEach((el) => { el.textContent = t(el.dataset.i18n); });
  document.querySelectorAll('[data-i18n-aria]').forEach((el) => el.setAttribute('aria-label', t(el.dataset.i18nAria)));
  document.title = t('appTitle');
  updateTitle();
}

/* ---------------------------- Segmented controls ---------------------------- */
function setSegmented(el, value) {
  el.querySelectorAll('button').forEach((b) => b.classList.toggle('active', b.dataset.value === value));
}
function getSegmented(el) {
  const a = el.querySelector('button.active');
  return a ? a.dataset.value : null;
}
function bindSegmented(el, onChange) {
  el.addEventListener('click', (e) => {
    const b = e.target.closest('button');
    if (!b) return;
    setSegmented(el, b.dataset.value);
    onChange(b.dataset.value);
  });
}

/* ---------------------------- Toast & modal ---------------------------- */
let toastTimer = null;
function toast(msg, ms = 2200) {
  const el = $('toast');
  el.textContent = msg;
  el.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { el.hidden = true; }, ms);
}

function modal({ title, body, okText, cancelText, danger }) {
  return new Promise((resolve) => {
    $('modalTitle').textContent = title || '';
    $('modalBody').innerHTML = body || '';
    const ok = $('modalOk'), cancel = $('modalCancel');
    ok.textContent = okText || t('ok');
    ok.className = 'btn ' + (danger ? 'btn-danger' : 'btn-primary');
    cancel.hidden = cancelText === null;
    cancel.textContent = cancelText || t('cancel');
    ok.parentElement.classList.toggle('single', cancelText === null);
    $('modal').hidden = false;
    const done = (v) => {
      $('modal').hidden = true;
      ok.onclick = cancel.onclick = $('modal').onclick = null;
      resolve(v);
    };
    ok.onclick = () => done(true);
    cancel.onclick = () => done(false);
    $('modal').onclick = (e) => { if (e.target === $('modal')) done(false); };
  });
}
const confirmDialog = (title, body, okText, danger = true) => modal({ title, body: esc(body), okText, danger });

/* =====================================================================
   ΝΕΟ SESSION
   ===================================================================== */
const form = {
  date: () => $('fDate'), speed: () => $('fSpeed'), incline: () => $('fIncline'),
  duration: () => $('fDuration'), weight: () => $('fWeight'), mode: () => $('fMode')
};

function readForm() {
  return {
    date: form.date().value,
    speed: num(form.speed().value),
    incline: num(form.incline().value) || 0,
    duration: num(form.duration().value),
    weight: num(form.weight().value),
    mode: getSegmented(form.mode()) || 'auto'
  };
}

function resetForm() {
  editingId = null;
  form.date().value = todayStr();
  form.speed().value = '';
  form.incline().value = '0';
  form.duration().value = '';
  form.weight().value = num(state.profile.weight) > 0 ? String(state.profile.weight) : '';
  setSegmented(form.mode(), 'auto');
  $('editBanner').hidden = true;
  updateTitle();
}

function fillForm(s) {
  form.date().value = s.date;
  form.speed().value = String(s.speed);
  form.incline().value = String(s.incline || 0);
  form.duration().value = String(s.duration);
  form.weight().value = num(s.weight) > 0 ? String(s.weight) : '';
  setSegmented(form.mode(), s.mode || 'auto');
}

let formDirty = false;
function renderNew() {
  if (!editingId && !formDirty) resetForm();
  $('editBanner').hidden = !editingId;
  $('btnSaveSession').textContent = editingId ? t('saveChanges') : t('save');
  updateLive();
}

function unit(u) { return `<span class="unit">${u}</span>`; }

function updateLive() {
  const f = readForm();
  const editing = editingId ? state.sessions.find((s) => s.id === editingId) : null;
  const height = editing && num(editing.height) > 0 ? num(editing.height) : num(state.profile.height);
  const ready = f.speed > 0 && f.duration > 0;
  const m = calc(Object.assign({}, f, { height }));

  $('rDistance').innerHTML = ready ? fmt(m.distance, 2) + unit('km') : '–';
  $('rPace').innerHTML = ready ? fmtPace(m.pace) + unit(t('perKm')) : '–';
  $('rKcal').innerHTML = ready && m.kcal !== null ? fmt(m.kcal) + unit('kcal') : '–';
  $('rSteps').innerHTML = ready && m.steps !== null ? fmt(m.steps) : '–';
  $('rStride').innerHTML = m.stride !== null ? fmt(m.stride * 100) + unit('cm') : '–';
  $('rKcalMin').innerHTML = f.speed > 0 && m.kcalMin !== null ? fmt(m.kcalMin, 1) : '–';

  $('durationHint').textContent = f.duration > 0 && (f.duration % 1 !== 0 || f.duration >= 60) ? `= ${fmtDuration(f.duration)}` : '';

  const autoType = activityType(f.speed || 0, 'auto');
  $('modeHint').textContent = f.speed > 0 ? t('autoIs', t(autoType)) : '';
  $('heightWarn').hidden = num(state.profile.height) > 0 || (editing && num(editing.height) > 0);
}

async function saveSession() {
  const f = readForm();
  if (!isDateStr(f.date)) return toast(t('invalidDate'));
  if (!(f.speed > 0) || !(f.duration > 0)) return toast(t('needFields'));
  if (!(f.weight > 0)) return toast(t('needWeight'));

  const before = records(editingId);
  let session;
  if (editingId) {
    session = state.sessions.find((s) => s.id === editingId);
    if (!session) { editingId = null; return saveSession(); }
    Object.assign(session, { date: f.date, speed: f.speed, incline: f.incline, duration: f.duration, weight: f.weight, mode: f.mode });
    if (!(num(session.height) > 0) && num(state.profile.height) > 0) session.height = num(state.profile.height);
    delete session.demo;
  } else {
    session = {
      id: uid(), date: f.date, speed: f.speed, incline: f.incline, duration: f.duration, weight: f.weight,
      mode: f.mode, height: num(state.profile.height) > 0 ? num(state.profile.height) : null,
      createdAt: new Date().toISOString()
    };
    state.sessions.push(session);
  }
  maybeUpdateProfileWeight(session.date, session.weight);
  persist();

  // Έλεγχος για νέα ρεκόρ
  const broken = [];
  RECORD_DEFS.forEach((def) => {
    const prev = before[def.key];
    const v = def.get(session);
    if (prev && v > prev.value) broken.push({ def, v, prev });
  });

  const wasEditing = !!editingId;
  formDirty = false;
  resetForm();
  toast(wasEditing ? t('sessionUpdated') : t('sessionSaved'));
  if (wasEditing) showView('history'); else { renderNew(); window.scrollTo({ top: 0, behavior: 'smooth' }); }

  if (broken.length) {
    const items = broken.map((b) => `<li><b>${t(b.def.label)}</b>: ${b.def.show(b.v)} <small>(${t('prevWas', b.def.show(b.prev.value))})</small></li>`).join('');
    await modal({ title: t('newRecordTitle'), body: `${t('newRecordBody')}<ul>${items}</ul>`, okText: '💪 ' + t('ok'), cancelText: null });
  }
}

function startEdit(id) {
  const s = state.sessions.find((x) => x.id === id);
  if (!s) return;
  editingId = id;
  formDirty = true;
  fillForm(s);
  showView('new');
}

function cancelEdit() {
  formDirty = false;
  resetForm();
  showView('history');
}

function stepField(id, delta) {
  const el = $(id);
  const dec = Math.abs(delta) < 1 ? 1 : 0;
  let v = num(el.value);
  if (!isFinite(v)) v = 0;
  v = Math.max(0, Math.round((v + delta) * 10) / 10);
  el.value = dec ? v.toFixed(1).replace(/\.0$/, '') : String(v);
  formDirty = true;
  updateLive();
}

/* =====================================================================
   ΙΣΤΟΡΙΚΟ
   ===================================================================== */
function renderHistory() {
  const list = $('historyList');
  if (!state.sessions.length) {
    list.innerHTML = `<div class="card empty"><div class="big">🏃</div><div><b>${t('historyEmpty')}</b></div><div>${t('historyEmptyHint')}</div></div>`;
    return;
  }
  const sorted = [...state.sessions].sort((a, b) => b.date.localeCompare(a.date) || String(b.createdAt || '').localeCompare(String(a.createdAt || '')));
  const groups = [];
  sorted.forEach((s) => {
    const g = groups[groups.length - 1];
    if (g && g.date === s.date) g.items.push(s); else groups.push({ date: s.date, items: [s] });
  });

  list.innerHTML = groups.map((g) => `
    <div class="day-group">
      <button class="day-head" data-day="${g.date}"><span>${esc(fmtDayHeading(g.date))}</span><span class="go">📊 ›</span></button>
      ${g.items.map(sessionCard).join('')}
    </div>`).join('');
}

function sessionCard(s) {
  const m = metricsOf(s);
  const item = (k, v) => `<div class="s-item"><div class="k">${k}</div><div class="v">${v}</div></div>`;
  const modeNote = s.mode && s.mode !== 'auto' ? ' ✋' : '';
  return `
    <div class="card session-card">
      <div class="s-top">
        <div class="s-main">${fmt(m.distance, 2)} km · ${fmtDuration(num(s.duration))}</div>
        <div>
          ${s.demo ? '<span class="badge demo">demo</span>' : ''}
          <span class="badge ${m.type}">${t(m.type)}${modeNote}</span>
        </div>
      </div>
      <div class="s-grid">
        ${item(t('spd'), `${fmt(num(s.speed), 1)} km/h`)}
        ${item(t('incl'), `${fmt(num(s.incline) || 0, 1)}%`)}
        ${item(t('pace'), `${fmtPace(m.pace)} ${t('perKm')}`)}
        ${item(t('calories'), `${fmt(m.kcal)} kcal`)}
        ${item(t('steps'), m.steps !== null ? fmt(m.steps) : '–')}
        ${item(t('weight'), `${fmt(num(s.weight), 1)} kg`)}
      </div>
      <div class="s-actions">
        <button class="btn btn-secondary" data-edit="${s.id}">✏️ ${t('edit')}</button>
        <button class="btn btn-danger-outline" data-del="${s.id}">🗑️ ${t('delete')}</button>
      </div>
    </div>`;
}

async function deleteSession(id) {
  const s = state.sessions.find((x) => x.id === id);
  if (!s) return;
  const m = metricsOf(s);
  const desc = `${fmtDate(s.date)} · ${fmt(m.distance, 2)} km · ${fmtDuration(num(s.duration))}`;
  if (!(await confirmDialog(t('confirmDeleteTitle'), t('confirmDeleteBody', desc), t('delete')))) return;
  state.sessions = state.sessions.filter((x) => x.id !== id);
  persist();
  toast(t('deletedMsg'));
  renderHistory();
  renderDemoBanner();
}

/* =====================================================================
   ΣΤΑΤΙΣΤΙΚΑ
   ===================================================================== */
const charts = {};
let statsPeriod = 'week';
let statsDay = todayStr();
let chartMetric = 'distance';

function openDayStats(date) {
  if (!isDateStr(date)) return;
  statsPeriod = 'day';
  statsDay = date > todayStr() ? todayStr() : date;
  if (currentView === 'stats') { renderStats(); window.scrollTo({ top: 0, behavior: 'smooth' }); }
  else showView('stats');
}

function metricLabel(metric) {
  return { distance: t('distance') + ' (km)', kcal: t('calories') + ' (kcal)', steps: t('steps'), time: t('metricMinutes'), sessions: t('metricSessions') }[metric];
}
function metricShort(metric) {
  return { distance: t('distance'), kcal: t('calories'), steps: t('steps'), time: t('metricMinutes'), sessions: t('metricSessions') }[metric];
}
function fmtMetric(metric, v) {
  switch (metric) {
    case 'distance': return `${fmt(v, metric === 'distance' && v < 100 ? 1 : 0)} km`;
    case 'kcal': return `${fmt(v)} kcal`;
    case 'steps': return fmt(v);
    case 'time': return fmtDuration(v);
    case 'sessions': return fmt(v);
  }
  return fmt(v);
}

function renderStats() {
  setSegmented($('statsPeriod'), statsPeriod);
  setSegmented($('chartMetric'), chartMetric);

  const isDay = statsPeriod === 'day';
  $('dayPicker').hidden = !isDay;
  $('dayLabel').hidden = !isDay;
  let list;
  if (isDay) {
    const today = todayStr();
    if (!isDateStr(statsDay) || statsDay > today) statsDay = today;
    $('statsDate').value = statsDay;
    $('statsDate').max = today;
    $('dayNext').disabled = statsDay >= today;
    $('dayLabel').textContent = fmtDayHeading(statsDay);
    list = daySessions(statsDay);
  } else {
    list = statsPeriod === 'week' ? currentWeekSessions() : statsPeriod === 'month' ? currentMonthSessions() : state.sessions;
  }
  renderDayExtras(isDay ? list : null);
  renderHealthSteps(isDay ? list : null);
  const tot = totalsOf(list);
  const avgSpeed = tot.time > 0 ? tot.distance / (tot.time / 60) : null;
  const box = (k, v, wide) => `<div class="total${wide ? ' wide' : ''}"><div class="k">${k}</div><div class="v">${v}</div></div>`;
  $('statsTotals').innerHTML =
    box(t('sessions'), fmt(tot.count)) +
    box(t('distance'), fmt(tot.distance, 2) + unit('km')) +
    box(t('calories'), fmt(tot.kcal) + unit('kcal')) +
    box(t('treadmillSteps'), fmt(tot.steps)) +
    box(t('time'), fmtDuration(tot.time)) +
    box(t('avgSpeed'), avgSpeed ? fmt(avgSpeed, 1) + unit('km/h') : '–');

  renderStatsCharts();
}

/** Στην προβολή «Ημέρα»: πρόοδος ημερήσιου στόχου και τα sessions της ημέρας. */
function renderDayExtras(list) {
  const goalEl = $('dayGoal'), listEl = $('daySessions');
  if (!list) { goalEl.hidden = true; listEl.hidden = true; return; }

  const g = state.goals.daily;
  const metric = METRICS.includes(g.metric) ? g.metric : 'distance';
  const target = num(g.target);
  goalEl.hidden = !(target > 0);
  if (target > 0) {
    const value = goalValue(metric, list, statsDay, statsDay);
    goalEl.innerHTML = `
      <div class="goal-head"><div class="card-title" style="margin:0">${t('dailyGoal')}</div><div class="goal-period">${esc(goalMetricLabel(metric))}</div></div>
      ${goalProgressHtml(metric, target, value)}`;
  }

  listEl.hidden = false;
  listEl.innerHTML = list.length ? `<div class="card list-card">${list.map((s) => {
    const m = metricsOf(s);
    return `<div class="w-row">
      <div class="w-date"><b>${fmt(m.distance, 2)} km · ${fmtDuration(num(s.duration))}</b>
        <small>${fmt(num(s.speed), 1)} km/h · ${fmt(num(s.incline) || 0, 1)}% · ${fmt(m.kcal)} kcal</small></div>
      <span class="badge ${m.type}">${t(m.type)}</span>
    </div>`;
  }).join('')}</div>` : `<div class="card empty">${t('dayEmpty')}</div>`;
}

/* ---------------------------- Βήματα ημέρας (Health) ---------------------------- */
// Τα φέρνει μια Συντόμευση του iPhone στο πρόχειρο· εδώ τα επικολλάμε (ή γράφονται με το χέρι).
const stepsTargetDay = () => (statsPeriod === 'day' ? statsDay : todayStr());

function renderHealthSteps(dayList) {
  const box = (k, v, sub, wide) => `<div class="total${wide ? ' wide' : ''}"><div class="k">${k}</div><div class="v">${v}</div>${sub ? `<div class="sub">${sub}</div>` : ''}</div>`;
  const ds = state.dailySteps;
  if (dayList) {
    const v = ds[statsDay];
    const tm = totalsOf(dayList).steps;
    $('hsTotals').innerHTML = box(t('stepsDay'), v !== undefined ? fmt(v) : '–', v !== undefined ? (tm ? t('stepsTreadmill', fmt(tm)) : '') : t('stepsNone'), true);
  } else {
    let from = null;
    if (statsPeriod === 'week') from = toDateStr(weekStart(new Date()));
    else if (statsPeriod === 'month') from = monthKey(new Date()) + '-01';
    const vals = Object.keys(ds).filter((k) => !from || k >= from).map((k) => ds[k]);
    const total = vals.reduce((a, b) => a + b, 0);
    $('hsTotals').innerHTML = vals.length
      ? box(t('stepsTotal'), fmt(total), t('stepsDaysRec', vals.length)) + box(t('stepsAvg'), fmt(total / vals.length))
      : box(t('stepsDay'), '–', t('stepsNone'), true);
  }
  $('hsSync').textContent = syncStatusText();
  const days = aggregateDays('steps');
  days.values = days.keys.map((k) => ds[k] || 0);
  barChart('steps', 'chartSteps', days, 'steps', {
    highlight: statsPeriod === 'day' ? days.keys.indexOf(statsDay) : days.keys.length - 1,
    onClick: (i) => openDayStats(days.keys[i])
  });
}

/** Βρίσκει τον αριθμό βημάτων (και προαιρετικά ημερομηνία YYYY-MM-DD) σε κείμενο του προχείρου. */
function parseStepsText(text) {
  if (typeof text !== 'string') return null;
  let s = text.trim(), date = null;
  const dm = s.match(/(\d{4})-(\d{1,2})-(\d{1,2})/);
  if (dm) { date = `${dm[1]}-${pad(+dm[2])}-${pad(+dm[3])}`; s = s.replace(dm[0], ' '); }
  const nm = s.match(/\d[\d.,\s\u00a0\u202f']*/);
  if (!nm) return null;
  let raw = nm[0].trim().replace(/[\s\u00a0\u202f']/g, '');
  raw = raw.replace(/[.,]\d{1,2}$/, '').replace(/[.,]/g, ''); // δεκαδικά έξω, διαχωριστικά χιλιάδων έξω
  const steps = parseInt(raw, 10);
  if (!validSteps(steps)) return null;
  if (!date || !isDateStr(date) || date > todayStr()) date = todayStr();
  return { date, steps };
}

function setDaySteps(date, steps) {
  if (steps === null) delete state.dailySteps[date];
  else state.dailySteps[date] = steps;
  persist();
  if (statsPeriod === 'day' && date !== statsDay) openDayStats(date);
  else renderStats();
}

/* ---------- Αυτόματος συγχρονισμός: σχόλια του issue στο ιδιωτικό repo ---------- */
const syncConfigured = () => !!state.sync.token && /^[\w.-]+\/[\w.-]+$/.test(state.sync.repo || '');
const syncCommentsUrl = () => `https://api.github.com/repos/${state.sync.repo || 'χρήστης/repo'}/issues/${state.sync.issue || 1}/comments`;
let syncing = false, lastSyncTry = 0;

function syncStatusText() {
  const s = state.sync;
  if (!syncConfigured()) return t('syncOff');
  if (s.lastError) return '⚠️ ' + s.lastError;
  if (!s.lastSync) return t('syncNever');
  return t('syncLast', new Date(s.lastSync).toLocaleString(locale(), { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' }));
}
function renderSyncStatus() { $('syncStatus').textContent = syncStatusText(); }

/** Ένα σχόλιο = βήματα. Αν δεν γράφει ημερομηνία, μετράει η (τοπική) ημέρα που γράφτηκε. */
function parseSyncComment(c) {
  const body = String((c && c.body) || '');
  const p = parseStepsText(body);
  if (!p) return null;
  if (!/\d{4}-\d{1,2}-\d{1,2}/.test(body) && c.created_at) {
    const d = new Date(c.created_at);
    if (!isNaN(d)) p.date = toDateStr(d);
  }
  return p;
}

async function syncSteps(manual = false) {
  const s = state.sync;
  if (!syncConfigured()) { if (manual) toast(t('syncNeedSetup')); return; }
  if (syncing || (!manual && Date.now() - lastSyncTry < 60000)) return;
  if (navigator.onLine === false) { if (manual) toast(t('syncOffline')); return; }
  syncing = true; lastSyncTry = Date.now();
  let changed = new Set();
  try {
    let newest = s.since;
    for (let page = 1; page <= 50; page++) {
      const url = syncCommentsUrl() + `?per_page=100&page=${page}` + (s.since ? `&since=${encodeURIComponent(s.since)}` : '');
      const res = await fetch(url, { cache: 'no-store', headers: { Accept: 'application/vnd.github+json', Authorization: `Bearer ${s.token}` } });
      if (!res.ok) throw new Error(res.status === 401 ? t('syncBadToken') : (res.status === 404 || res.status === 403) ? t('syncNotFound') : 'HTTP ' + res.status);
      const list = await res.json();
      list.forEach((c) => {
        const p = parseSyncComment(c);
        // Κρατάμε τη μεγαλύτερη τιμή της ημέρας (μια εκτέλεση με κλειδωμένο κινητό μπορεί να δώσει 0).
        if (p && !(state.dailySteps[p.date] >= p.steps)) { state.dailySteps[p.date] = p.steps; changed.add(p.date); }
        if (c.updated_at && (!newest || c.updated_at > newest)) newest = c.updated_at;
      });
      if (list.length < 100) break;
    }
    s.since = newest; s.lastSync = new Date().toISOString(); s.lastError = null;
  } catch (e) {
    s.lastError = (e && e.message) || String(e);
    if (manual) toast('⚠️ ' + s.lastError, 3500);
  }
  syncing = false;
  persist();
  if (manual && !s.lastError) toast(changed.size ? t('syncDone', changed.size) : t('syncNothing'));
  if (currentView === 'stats') renderStats();
  if (currentView === 'goals') renderGoals();
  if (currentView === 'settings') renderSyncStatus();
}

async function copyText(text) {
  try { await navigator.clipboard.writeText(text); toast(t('copied')); }
  catch (e) { toast(t('copyFailed')); }
}

function saveSyncSettings() {
  const repo = $('syncRepo').value.trim().replace(/^https?:\/\/github\.com\//, '').replace(/\/+$/, '');
  const token = $('syncToken').value.trim();
  if (repo !== state.sync.repo) state.sync.since = null;
  state.sync.repo = repo;
  state.sync.token = token;
  state.sync.lastError = null;
  persist();
  $('syncRepo').value = repo;
  syncSteps(true);
}

async function pasteSteps() {
  let text = null;
  try { if (navigator.clipboard && navigator.clipboard.readText) text = await navigator.clipboard.readText(); } catch (e) { /* άρνηση ή δεν υποστηρίζεται */ }
  const p = parseStepsText(text);
  if (!p) { toast(t('pasteFailed'), 3500); return editSteps(todayStr()); }
  setDaySteps(p.date, p.steps);
  toast(t('stepsSaved', `${fmt(p.steps)} · ${fmtDate(p.date, { day: 'numeric', month: 'short' })}`));
}

async function editSteps(date) {
  const cur = state.dailySteps[date];
  const ok = await modal({
    title: t('stepsFor', fmtDate(date, { weekday: 'short', day: 'numeric', month: 'short' })),
    body: `<input id="stepsInput" class="input input-big" type="text" inputmode="numeric" autocomplete="off" value="${cur !== undefined ? cur : ''}"><p class="hint">${t('stepsEditHint')}</p>`,
    okText: t('save')
  });
  if (!ok) return;
  const val = $('stepsInput').value.trim();
  if (val === '') { if (cur !== undefined) { setDaySteps(date, null); toast(t('stepsDeleted')); } return; }
  const p = parseStepsText(val);
  if (!p) return toast(t('stepsInvalid'));
  setDaySteps(date, p.steps);
  toast(t('stepsSaved', fmt(p.steps)));
}

function aggregateDays(metric, n = 14) {
  const start = addDays(new Date(), -(n - 1));
  const keys = [], labels = [];
  for (let i = 0; i < n; i++) {
    const d = addDays(start, i);
    keys.push(toDateStr(d));
    labels.push(d.toLocaleDateString(locale(), { day: 'numeric', month: 'numeric' }));
  }
  const values = new Array(n).fill(0);
  state.sessions.forEach((s) => {
    const idx = keys.indexOf(s.date);
    if (idx >= 0) values[idx] += metricValue(s, metric);
  });
  return { labels, values, keys };
}

function aggregateWeeks(metric, n = 12) {
  const start = addDays(weekStart(new Date()), -7 * (n - 1));
  const labels = [], values = new Array(n).fill(0);
  for (let i = 0; i < n; i++) labels.push(addDays(start, i * 7).toLocaleDateString(locale(), { day: 'numeric', month: 'numeric' }));
  state.sessions.forEach((s) => {
    const idx = Math.floor(dayDiff(toDateStr(start), toDateStr(weekStart(parseDate(s.date)))) / 7);
    if (idx >= 0 && idx < n) values[idx] += metricValue(s, metric);
  });
  return { labels, values };
}

function aggregateMonths(metric, n = 12) {
  const now = new Date();
  const keys = [], labels = [];
  for (let i = n - 1; i >= 0; i--) {
    const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
    keys.push(monthKey(d));
    labels.push(d.toLocaleDateString(locale(), { month: 'short', year: '2-digit' }));
  }
  const values = new Array(n).fill(0);
  state.sessions.forEach((s) => {
    const idx = keys.indexOf(s.date.slice(0, 7));
    if (idx >= 0) values[idx] += metricValue(s, metric);
  });
  return { labels, values };
}

function chartColors(n, hi = n - 1) {
  return Array.from({ length: n }, (_, i) => (i === hi ? '#34d399' : 'rgba(52, 211, 153, 0.45)'));
}

function barChart(key, canvasId, data, metric, extra = {}) {
  if (typeof Chart === 'undefined') return;
  const n = data.values.length;
  const cfg = {
    type: 'bar',
    data: {
      labels: data.labels,
      datasets: [{ label: metricLabel(metric), data: data.values.map((v) => (metric === 'distance' ? Math.round(v * 100) / 100 : Math.round(v))), backgroundColor: chartColors(n, extra.highlight !== undefined ? extra.highlight : n - 1), borderRadius: 6, maxBarThickness: 28 }]
    },
    options: {
      responsive: true, maintainAspectRatio: false, animation: { duration: 300 },
      onClick: extra.onClick ? (e, els) => { if (els.length) { const i = els[0].index; setTimeout(() => extra.onClick(i), 0); } } : undefined,
      onHover: extra.onClick ? (e, els) => { e.native.target.style.cursor = els.length ? 'pointer' : 'default'; } : undefined,
      plugins: {
        legend: { display: false },
        tooltip: { callbacks: { label: (ctx) => ' ' + fmtMetric(metric, ctx.parsed.y) } }
      },
      scales: {
        x: { grid: { display: false }, ticks: { maxRotation: 0, autoSkip: true, autoSkipPadding: 6, font: { size: 11 } } },
        y: { beginAtZero: true, grid: { color: 'rgba(148,163,184,0.12)' }, ticks: { precision: 0, font: { size: 11 }, callback: (v) => fmt(v) } }
      }
    }
  };
  if (charts[key]) charts[key].destroy();
  charts[key] = new Chart($(canvasId), cfg);
}

function renderStatsCharts() {
  const days = aggregateDays(chartMetric);
  barChart('day', 'chartDay', days, chartMetric, {
    highlight: statsPeriod === 'day' ? days.keys.indexOf(statsDay) : days.keys.length - 1,
    onClick: (i) => openDayStats(days.keys[i])
  });
  barChart('week', 'chartWeek', aggregateWeeks(chartMetric), chartMetric);
  barChart('month', 'chartMonth', aggregateMonths(chartMetric), chartMetric);
}

/* =====================================================================
   ΣΤΟΧΟΙ, STREAK, ΡΕΚΟΡ
   ===================================================================== */
function renderGoals() {
  const st = streaks();
  $('streakCurrent').textContent = st.current;
  $('streakBest').textContent = st.best;

  renderGoalCard('daily', $('goalDaily'), t('dailyGoal'), t('todayLower'), daySessions(todayStr()));
  renderGoalCard('weekly', $('goalWeekly'), t('weeklyGoal'), t('thisWeek'), currentWeekSessions());
  renderGoalCard('monthly', $('goalMonthly'), t('monthlyGoal'), t('thisMonth'), currentMonthSessions());

  const rec = records();
  const anyRec = RECORD_DEFS.some((d) => rec[d.key]);
  $('recordsList').innerHTML = anyRec ? RECORD_DEFS.map((d) => {
    const r = rec[d.key];
    return `<div class="record"><div class="ico">${d.icon}</div><div class="txt"><div class="k">${t(d.label)}</div><div class="v">${r ? d.show(r.value) : '–'}</div></div><div class="d">${r ? esc(fmtDate(r.date)) : ''}</div></div>`;
  }).join('') : `<div class="empty">${t('noRecords')}</div>`;
}

/** Τιμή στόχου στο διάστημα from..to (YYYY-MM-DD, μαζί και τα δύο).
 *  Για τα βήματα: όλα τα βήματα της ημέρας από το Health όπου υπάρχουν (περιέχουν και τον διάδρομο),
 *  αλλιώς τα βήματα των sessions εκείνης της ημέρας. */
function goalValue(metric, list, from, to) {
  if (metric !== 'steps') return list.reduce((sum, s) => sum + metricValue(s, metric), 0);
  const perDay = {};
  list.forEach((s) => { perDay[s.date] = (perDay[s.date] || 0) + metricValue(s, 'steps'); });
  Object.keys(state.dailySteps).forEach((d) => {
    if (d >= from && d <= to) perDay[d] = Math.max(state.dailySteps[d], perDay[d] || 0);
  });
  return Object.values(perDay).reduce((a, b) => a + b, 0);
}
const goalRange = (which) => {
  const today = todayStr();
  if (which === 'weekly') { const ws = weekStart(new Date()); return [toDateStr(ws), toDateStr(addDays(ws, 6))]; }
  if (which === 'monthly') { const k = monthKey(new Date()); return [k + '-01', k + '-31']; }
  return [today, today];
};
const goalMetricLabel = (metric) => (metric === 'steps' ? t('stepsAllDay') : metricShort(metric));

const goalUnit = (metric) => ({ distance: 'km', kcal: 'kcal', steps: t('stepsUnit'), time: t('minUnit'), sessions: '' }[metric]);

function goalProgressHtml(metric, target, value) {
  const unitTxt = goalUnit(metric);
  const pct = Math.min(100, (value / target) * 100);
  const done = value >= target;
  const valTxt = metric === 'distance' ? fmt(value, 1) : fmt(value);
  const left = target - value;
  const leftTxt = metric === 'distance' ? `${fmt(left, 1)} km` : `${fmt(Math.ceil(left))} ${unitTxt}`;
  return `
    <div class="progress ${done ? 'done' : ''}"><div style="width:${pct}%"></div></div>
    <div class="goal-nums"><b>${valTxt} / ${fmt(target, metric === 'distance' && target % 1 ? 1 : 0)} ${unitTxt}</b><span>${fmt(Math.floor((value / target) * 100))}%</span></div>
    <div class="goal-msg ${done ? 'done' : ''}">${done ? t('goalDone') : t('goalLeft', leftTxt.trim())}</div>`;
}

function renderGoalCard(which, el, title, periodLabel, list) {
  const goal = state.goals[which];
  const metric = METRICS.includes(goal.metric) ? goal.metric : 'distance';
  const target = num(goal.target);
  const value = goalValue(metric, list, ...goalRange(which));
  const options = METRICS.map((m) => `<option value="${m}" ${m === metric ? 'selected' : ''}>${metricShort(m)}</option>`).join('');
  const unitTxt = goalUnit(metric);
  const progress = target > 0 ? goalProgressHtml(metric, target, value) : `<div class="goal-msg">${t('goalNone')}</div>`;

  el.innerHTML = `
    <div class="goal-head"><div class="card-title" style="margin:0">${title}</div><div class="goal-period">${periodLabel}</div></div>
    ${metric === 'steps' ? `<p class="hint" style="margin:-4px 2px 10px">${t('stepsGoalHint')}</p>` : ''}
    <div class="goal-controls">
      <label class="field" style="margin:0"><span class="field-label">${t('goalMetric')}</span>
        <select class="input" data-goal-metric="${which}">${options}</select></label>
      <label class="field" style="margin:0"><span class="field-label">${t('goalTarget')}${unitTxt ? ` (${unitTxt})` : ''}</span>
        <input class="input" type="text" inputmode="decimal" data-goal-target="${which}" value="${target > 0 ? target : ''}" placeholder="0"></label>
    </div>
    ${progress}`;
}

function onGoalChange(e) {
  const mSel = e.target.closest('[data-goal-metric]');
  const tIn = e.target.closest('[data-goal-target]');
  if (mSel) {
    const g = state.goals[mSel.dataset.goalMetric];
    if (g.metric !== mSel.value) { g.metric = mSel.value; g.target = null; }
  } else if (tIn) {
    const v = num(tIn.value);
    state.goals[tIn.dataset.goalTarget].target = v > 0 ? v : null;
  } else return;
  persist();
  renderGoals();
  toast(t('goalSaved'), 1200);
}

/* =====================================================================
   ΒΑΡΟΣ
   ===================================================================== */
function renderWeight() {
  if (!isDateStr($('wDate').value)) $('wDate').value = todayStr();
  if (!$('wValue').value && num(state.profile.weight) > 0) $('wValue').value = String(state.profile.weight);

  const series = weightSeries();
  const box = (k, v, cls = '') => `<div class="total"><div class="k">${k}</div><div class="v ${cls}">${v}</div></div>`;
  if (series.length) {
    const first = series[0], last = series[series.length - 1];
    const diff = last.weight - first.weight;
    const sign = diff > 0 ? '+' : diff < 0 ? '−' : '±';
    $('weightSummary').innerHTML =
      box(t('currentW'), fmt(last.weight, 1) + unit('kg')) +
      box(t('firstW'), fmt(first.weight, 1) + unit('kg')) +
      `<div class="total wide"><div class="k">${t('changeW')} <small>(${esc(fmtDate(first.date))})</small></div><div class="v ${diff > 0 ? 'pos' : diff < 0 ? 'neg' : ''}">${sign}${fmt(Math.abs(diff), 1)}${unit('kg')}</div></div>`;
  } else {
    $('weightSummary').innerHTML = box(t('currentW'), num(state.profile.weight) > 0 ? fmt(num(state.profile.weight), 1) + unit('kg') : '–');
  }

  $('weightList').innerHTML = series.length ? [...series].reverse().map((w) => `
    <div class="w-row">
      <div class="w-date">${esc(fmtDate(w.date))}<small>${w.source === 'session' ? t('fromSession') : t('manualEntry')}${w.demo ? ' · demo' : ''}</small></div>
      <div class="w-val">${fmt(w.weight, 1)} kg</div>
      <button class="w-del" data-wdel="${w.id}" ${w.source === 'session' ? 'disabled' : ''} aria-label="${t('delete')}">✕</button>
    </div>`).join('') + `<p class="hint" style="padding:0 0 12px">${t('weightSessionNote')}</p>`
    : `<div class="empty">${t('weightEmpty')}</div>`;

  renderWeightChart(series);
}

function renderWeightChart(series) {
  if (typeof Chart === 'undefined') return;
  if (charts.weight) charts.weight.destroy();
  const values = series.map((w) => w.weight);
  const min = values.length ? Math.min(...values) : 0, max = values.length ? Math.max(...values) : 0;
  charts.weight = new Chart($('chartWeight'), {
    type: 'line',
    data: {
      labels: series.map((w) => parseDate(w.date).toLocaleDateString(locale(), { day: 'numeric', month: 'short' })),
      datasets: [{
        label: t('weight'), data: values, borderColor: '#34d399', backgroundColor: 'rgba(52,211,153,0.12)',
        fill: true, tension: 0.3, pointRadius: series.length > 40 ? 0 : 3, pointBackgroundColor: '#34d399', borderWidth: 2.5
      }]
    },
    options: {
      responsive: true, maintainAspectRatio: false, animation: { duration: 300 },
      plugins: { legend: { display: false }, tooltip: { callbacks: { label: (ctx) => ` ${fmt(ctx.parsed.y, 1)} kg` } } },
      scales: {
        x: { grid: { display: false }, ticks: { maxRotation: 0, autoSkip: true, autoSkipPadding: 10, font: { size: 11 } } },
        y: { suggestedMin: Math.floor(min - 1), suggestedMax: Math.ceil(max + 1), grid: { color: 'rgba(148,163,184,0.12)' }, ticks: { font: { size: 11 }, callback: (v) => fmt(v, 0) } }
      }
    }
  });
}

function addWeight() {
  const date = $('wDate').value;
  const w = num($('wValue').value);
  if (!isDateStr(date)) return toast(t('invalidDate'));
  if (!(w > 20 && w < 400)) return toast(t('invalidWeight'));
  const existing = state.weights.find((x) => x.date === date);
  if (existing) { existing.weight = Math.round(w * 10) / 10; delete existing.demo; }
  else state.weights.push({ id: uid(), date, weight: Math.round(w * 10) / 10 });
  maybeUpdateProfileWeight(date, Math.round(w * 10) / 10);
  persist();
  toast(t('weightSaved'));
  renderWeight();
}

async function deleteWeight(id) {
  const w = state.weights.find((x) => x.id === id);
  if (!w) return;
  if (!(await confirmDialog(t('confirmDeleteWeightTitle'), `${fmtDate(w.date)} · ${fmt(w.weight, 1)} kg`, t('delete')))) return;
  state.weights = state.weights.filter((x) => x.id !== id);
  persist();
  renderWeight();
  renderDemoBanner();
}

/* =====================================================================
   ΠΡΟΦΙΛ
   ===================================================================== */
const validHeight = (h) => h > 50 && h < 260;
const validWeight = (w) => w > 20 && w < 400;
const validBirthYear = (y) => y >= 1900 && y <= new Date().getFullYear() - 5;

function renderProfile() {
  const p = state.profile;
  $('pHeight').value = num(p.height) > 0 ? String(p.height) : '';
  $('pWeight').value = num(p.weight) > 0 ? String(p.weight) : '';
  $('pBirthYear').value = num(p.birthYear) > 0 ? String(p.birthYear) : '';
  $('pTargetWeight').value = num(p.targetWeight) > 0 ? String(p.targetWeight) : '';
  setSegmented($('pSex'), p.sex || '');
  renderProfileStats();
}

function readProfileForm() {
  return {
    sex: getSegmented($('pSex')),
    height: num($('pHeight').value), weight: num($('pWeight').value),
    birthYear: num($('pBirthYear').value), targetWeight: num($('pTargetWeight').value)
  };
}

/** Οι αριθμοί υπολογίζονται ζωντανά από τη φόρμα, πριν καν πατήσεις Αποθήκευση. */
function renderProfileStats() {
  const p = readProfileForm();
  const h = validHeight(p.height) ? p.height : null;
  const w = validWeight(p.weight) ? p.weight : null;
  const tw = validWeight(p.targetWeight) ? p.targetWeight : null;
  const age = validBirthYear(p.birthYear) ? new Date().getFullYear() - Math.round(p.birthYear) : null;
  const bmi = h && w ? w / Math.pow(h / 100, 2) : null;
  const bmr = h && w && age && p.sex ? 10 * w + 6.25 * h - 5 * age + (p.sex === 'male' ? 5 : -161) : null;
  const bmiCat = bmi === null ? '' : bmi < 18.5 ? t('bmiUnder') : bmi < 25 ? t('bmiNormal') : bmi < 30 ? t('bmiOver') : t('bmiObese');

  let target = '–', targetSub = '';
  if (w && tw) {
    const diff = w - tw;
    if (Math.abs(diff) < 0.05) target = t('targetReached');
    else { target = fmt(Math.abs(diff), 1) + unit('kg'); targetSub = diff > 0 ? t('toLose') : t('toGain'); }
  }

  const box = (k, v, sub) => `<div class="total"><div class="k">${k}</div><div class="v">${v}</div>${sub ? `<div class="sub">${sub}</div>` : ''}</div>`;
  $('profileStats').innerHTML =
    box(t('bmi'), bmi ? fmt(bmi, 1) : '–', bmiCat) +
    box(t('bmr'), bmr ? fmt(bmr) + unit('kcal') : '–', bmr ? t('perDayLower') : (h && w ? t('needForBmr') : '')) +
    box(t('age'), age !== null ? age + unit(t('yearsUnit')) : '–') +
    box(t('toTarget'), target, targetSub) +
    box(t('strideWalk'), h ? fmt(h * 0.415) + unit('cm') : '–') +
    box(t('strideRun'), h ? fmt(h * 0.65) + unit('cm') : '–');
}

function saveProfile() {
  const p = readProfileForm();
  state.profile.sex = p.sex === 'male' || p.sex === 'female' ? p.sex : null;
  state.profile.height = validHeight(p.height) ? Math.round(p.height) : null;
  state.profile.weight = validWeight(p.weight) ? Math.round(p.weight * 10) / 10 : null;
  state.profile.birthYear = validBirthYear(p.birthYear) ? Math.round(p.birthYear) : null;
  state.profile.targetWeight = validWeight(p.targetWeight) ? Math.round(p.targetWeight * 10) / 10 : null;
  delete state.profile.demoFields;
  persist();
  toast(t('profileSaved'));
  renderProfile();
}

/* =====================================================================
   ΡΥΘΜΙΣΕΙΣ
   ===================================================================== */
function renderSettings() {
  setSegmented($('langSwitch'), state.settings.lang);
  $('appVersion').textContent = `v${APP_VERSION}`;
  $('syncRepo').value = state.sync.repo || '';
  $('syncToken').value = state.sync.token || '';
  renderSyncStatus();
}

function setLang(lang) {
  state.settings.lang = lang;
  persist();
  applyI18n();
  renderView(currentView);
}

async function exportData() {
  // Το κλειδί του GitHub δεν μπαίνει ποτέ στο αρχείο αντιγράφου.
  const data = Object.assign({ exportedAt: new Date().toISOString(), app: 'treadmill', appVersion: APP_VERSION }, state, { sync: Object.assign({}, state.sync, { token: '' }) });
  const json = JSON.stringify(data, null, 2);
  const name = `treadmill-backup-${todayStr()}.json`;
  const isIOS = /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  try {
    if (isIOS && navigator.canShare) {
      const file = new File([json], name, { type: 'application/json' });
      if (navigator.canShare({ files: [file] })) {
        await navigator.share({ files: [file], title: name });
        return;
      }
    }
  } catch (e) {
    if (e && e.name === 'AbortError') return;
  }
  const blob = new Blob([json], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url; a.download = name;
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 4000);
  toast(t('exportDone'));
}

function importData(file) {
  const reader = new FileReader();
  reader.onload = async () => {
    let data;
    try { data = JSON.parse(reader.result); } catch (e) { return toast(t('importBad')); }
    if (!data || typeof data !== 'object' || !Array.isArray(data.sessions)) return toast(t('importBad'));
    if (!(await confirmDialog(t('importConfirmTitle'), t('importConfirmBody', data.sessions.length), t('importJson')))) return;
    const keepSync = Object.assign({}, state.sync, { since: null });
    state = normalize(data);
    state.sync = keepSync;
    state.settings.seeded = true;
    persist();
    formDirty = false; editingId = null;
    applyI18n();
    toast(t('importDone'));
    showView('history');
  };
  reader.readAsText(file);
}

async function deleteAll() {
  if (!(await confirmDialog(t('deleteAllTitle'), t('deleteAllBody'), t('delete')))) return;
  const lang = state.settings.lang;
  state = defaultState();
  state.settings.lang = lang;
  state.settings.seeded = true;
  persist();
  formDirty = false; editingId = null;
  toast(t('allDeleted'));
  showView('new');
}

/* ---------------------------- Δοκιμαστικά δεδομένα ---------------------------- */
function clearDemoProfileField(f) {
  const list = state.profile.demoFields;
  if (!list) return;
  state.profile.demoFields = list.filter((x) => x !== f);
  if (!state.profile.demoFields.length) delete state.profile.demoFields;
}

function hasDemo() {
  return state.sessions.some((s) => s.demo) || state.weights.some((w) => w.demo);
}

function loadDemo() {
  removeDemoSilently();
  let seed = 7;
  const rnd = () => { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; };
  const today = new Date();
  const height = num(state.profile.height) > 0 ? num(state.profile.height) : 178;
  const demoFields = [];
  if (!(num(state.profile.height) > 0)) { state.profile.height = height; demoFields.push('height'); }

  // Μέρες πριν από σήμερα (0 = σήμερα) – δίνουν τρέχον streak 3 και καλύτερο 5
  const offsets = [0, 1, 2, 5, 6, 7, 8, 9, 12, 14, 16, 19, 21, 23, 26, 29, 33, 36, 40, 44, 47, 51, 55, 60, 64, 70, 77, 85];
  const startW = 84.6, endW = 81.4, span = offsets[offsets.length - 1];
  offsets.forEach((off, i) => {
    const d = addDays(today, -off);
    const isRun = i % 3 === 1;
    const speed = isRun ? 8 + Math.round(rnd() * 20) / 10 : 5 + Math.round(rnd() * 10) / 10;
    const incline = isRun ? Math.round(rnd() * 2) : [0, 2, 4, 6, 8, 10][Math.floor(rnd() * 6)];
    const duration = isRun ? 20 + Math.round(rnd() * 30) / 2 : 30 + Math.round(rnd() * 40) / 2;
    const weight = Math.round((endW + (startW - endW) * (off / span) + (rnd() - 0.5) * 0.6) * 10) / 10;
    state.sessions.push({
      id: 'demo-' + uid(), date: toDateStr(d), speed, incline, duration, weight, mode: 'auto', height,
      createdAt: new Date(d.getTime() + 18 * 3600000).toISOString(), demo: true
    });
  });
  [88, 74, 58, 31, 3].forEach((off) => {
    const weight = Math.round((endW + (startW - endW) * (off / span) + 0.2) * 10) / 10;
    state.weights.push({ id: 'demo-' + uid(), date: toDateStr(addDays(today, -off)), weight, demo: true });
  });
  if (!(num(state.profile.weight) > 0)) { state.profile.weight = endW; demoFields.push('weight'); }
  if (demoFields.length) state.profile.demoFields = demoFields;
  if (!(num(state.goals.daily.target) > 0)) state.goals.daily = { metric: 'distance', target: 3, demo: true };
  if (!(num(state.goals.weekly.target) > 0)) state.goals.weekly = { metric: 'distance', target: 15, demo: true };
  if (!(num(state.goals.monthly.target) > 0)) state.goals.monthly = { metric: 'kcal', target: 6000, demo: true };
  state.settings.seeded = true;
  persist();
}

function removeDemoSilently() {
  state.sessions = state.sessions.filter((s) => !s.demo);
  state.weights = state.weights.filter((w) => !w.demo);
  (state.profile.demoFields || []).forEach((f) => { state.profile[f] = null; });
  delete state.profile.demoFields;
  ['daily', 'weekly', 'monthly'].forEach((k) => { if (state.goals[k].demo) state.goals[k] = { metric: 'distance', target: null }; });
}

async function deleteDemo() {
  if (!hasDemo()) return toast(t('demoNone'));
  if (!(await confirmDialog(t('demoConfirmTitle'), t('demoConfirmBody'), t('delete')))) return;
  removeDemoSilently();
  state.settings.seeded = true;
  persist();
  if (editingId && !state.sessions.some((s) => s.id === editingId)) { editingId = null; formDirty = false; }
  toast(t('demoDeleted'));
  renderView(currentView);
}

function renderDemoBanner() {
  $('demoBanner').hidden = !hasDemo();
}

/* =====================================================================
   ΕΚΚΙΝΗΣΗ
   ===================================================================== */
function setupChartDefaults() {
  if (typeof Chart === 'undefined') return;
  Chart.defaults.color = '#94a3b8';
  Chart.defaults.borderColor = 'rgba(148,163,184,0.15)';
  Chart.defaults.font.family = getComputedStyle(document.body).fontFamily;
}

function bindEvents() {
  document.querySelectorAll('.tab').forEach((b) => b.addEventListener('click', () => {
    if (currentView === 'new' && editingId && b.dataset.view !== 'new') { editingId = null; formDirty = false; }
    showView(b.dataset.view);
  }));
  $('btnSettings').addEventListener('click', () => showView(currentView === 'settings' ? 'new' : 'settings'));
  document.addEventListener('click', (e) => {
    const g = e.target.closest('[data-goto]');
    if (g) showView(g.dataset.goto);
  });

  // Νέο session
  ['fSpeed', 'fIncline', 'fDuration', 'fWeight', 'fDate'].forEach((id) => $(id).addEventListener('input', () => { formDirty = true; updateLive(); }));
  document.querySelectorAll('.step-btn').forEach((b) => b.addEventListener('click', () => stepField(b.dataset.step, parseFloat(b.dataset.delta))));
  bindSegmented($('fMode'), () => { formDirty = true; updateLive(); });
  $('btnSaveSession').addEventListener('click', saveSession);
  $('btnCancelEdit').addEventListener('click', cancelEdit);

  // Ιστορικό
  $('historyList').addEventListener('click', (e) => {
    const ed = e.target.closest('[data-edit]');
    const del = e.target.closest('[data-del]');
    const day = e.target.closest('[data-day]');
    if (ed) startEdit(ed.dataset.edit);
    if (del) deleteSession(del.dataset.del);
    if (day) openDayStats(day.dataset.day);
  });

  // Στατιστικά
  bindSegmented($('statsPeriod'), (v) => { statsPeriod = v; renderStats(); });
  $('statsDate').addEventListener('change', (e) => { if (isDateStr(e.target.value)) openDayStats(e.target.value); });
  $('dayPrev').addEventListener('click', () => openDayStats(toDateStr(addDays(parseDate(statsDay), -1))));
  $('dayNext').addEventListener('click', () => openDayStats(toDateStr(addDays(parseDate(statsDay), 1))));
  bindSegmented($('chartMetric'), (v) => { chartMetric = v; renderStatsCharts(); });
  $('btnPasteSteps').addEventListener('click', pasteSteps);
  $('btnEditSteps').addEventListener('click', () => editSteps(stepsTargetDay()));
  const showStepsHelp = () => modal({ title: t('stepsHelpTitle'), body: t('stepsHelpBody'), cancelText: null });
  $('btnStepsHelp').addEventListener('click', showStepsHelp);
  $('btnSyncHelp').addEventListener('click', showStepsHelp);
  $('btnCopyUrl').addEventListener('click', () => copyText(syncCommentsUrl()));
  $('btnCopyAuth').addEventListener('click', () => {
    const tok = $('syncToken').value.trim() || state.sync.token;
    if (!tok) return toast(t('syncNeedSetup'));
    copyText('Bearer ' + tok);
  });
  $('btnSyncSave').addEventListener('click', saveSyncSettings);
  $('btnSyncNow').addEventListener('click', () => syncSteps(true));

  // Στόχοι
  $('view-goals').addEventListener('change', onGoalChange);

  // Βάρος
  $('btnAddWeight').addEventListener('click', addWeight);
  $('weightList').addEventListener('click', (e) => {
    const d = e.target.closest('[data-wdel]');
    if (d && !d.disabled) deleteWeight(d.dataset.wdel);
  });

  // Προφίλ
  $('btnSaveProfile').addEventListener('click', saveProfile);
  bindSegmented($('pSex'), renderProfileStats);
  ['pHeight', 'pWeight', 'pBirthYear', 'pTargetWeight'].forEach((id) => $(id).addEventListener('input', renderProfileStats));

  // Ρυθμίσεις
  bindSegmented($('langSwitch'), setLang);
  $('btnExport').addEventListener('click', exportData);
  $('btnImport').addEventListener('click', () => $('importFile').click());
  $('importFile').addEventListener('change', (e) => {
    const f = e.target.files && e.target.files[0];
    if (f) importData(f);
    e.target.value = '';
  });
  $('btnDemoLoad').addEventListener('click', () => { loadDemo(); toast(t('demoLoaded')); renderView(currentView); });
  $('btnDemoDelete').addEventListener('click', deleteDemo);
  $('btnDemoBannerDelete').addEventListener('click', deleteDemo);
  $('btnDeleteAll').addEventListener('click', deleteAll);

  // Όταν η εφαρμογή ξαναγίνεται ορατή (π.χ. την επόμενη μέρα), ανανέωσε ημερομηνίες/σύνολα
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible') {
      if (currentView !== 'settings') renderView(currentView);
      syncSteps();
    }
  });
}

function init() {
  if (firstRun || !state.settings.seeded) loadDemo();
  setupChartDefaults();
  applyI18n();
  bindEvents();
  showView('new');
  syncSteps();

  if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => {}));
  }
}

init();
