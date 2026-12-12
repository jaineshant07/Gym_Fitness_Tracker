export interface Exercise { id: string; name: string; muscle: string; equipment: string; cardio?: boolean }

const raw: [string, string, string][] = [
  ['Barbell Bench Press', 'Chest', 'Barbell'], ['Incline Dumbbell Press', 'Chest', 'Dumbbell'], ['Push-up', 'Chest', 'Bodyweight'],
  ['Cable Fly', 'Chest', 'Cable'], ['Chest Dip', 'Chest', 'Bodyweight'], ['Deadlift', 'Back', 'Barbell'],
  ['Pull-up', 'Back', 'Bodyweight'], ['Barbell Row', 'Back', 'Barbell'], ['Lat Pulldown', 'Back', 'Machine'],
  ['Seated Cable Row', 'Back', 'Cable'], ['One-arm Dumbbell Row', 'Back', 'Dumbbell'], ['Overhead Press', 'Shoulders', 'Barbell'],
  ['Lateral Raise', 'Shoulders', 'Dumbbell'], ['Face Pull', 'Shoulders', 'Cable'], ['Arnold Press', 'Shoulders', 'Dumbbell'],
  ['Barbell Curl', 'Biceps', 'Barbell'], ['Hammer Curl', 'Biceps', 'Dumbbell'], ['Preacher Curl', 'Biceps', 'Machine'],
  ['Triceps Pushdown', 'Triceps', 'Cable'], ['Skull Crusher', 'Triceps', 'Barbell'], ['Close-grip Bench Press', 'Triceps', 'Barbell'],
  ['Back Squat', 'Quads', 'Barbell'], ['Front Squat', 'Quads', 'Barbell'], ['Leg Press', 'Quads', 'Machine'],
  ['Leg Extension', 'Quads', 'Machine'], ['Bulgarian Split Squat', 'Quads', 'Dumbbell'], ['Romanian Deadlift', 'Hamstrings', 'Barbell'],
  ['Leg Curl', 'Hamstrings', 'Machine'], ['Hip Thrust', 'Glutes', 'Barbell'], ['Walking Lunge', 'Glutes', 'Dumbbell'],
  ['Standing Calf Raise', 'Calves', 'Machine'], ['Plank', 'Core', 'Bodyweight'], ['Hanging Leg Raise', 'Core', 'Bodyweight'],
  ['Cable Crunch', 'Core', 'Cable'], ['Kettlebell Swing', 'Glutes', 'Kettlebell'],
]
const cardio: [string, string, string][] = [['Running', 'Cardio', 'None'], ['Cycling', 'Cardio', 'Machine'], ['Rowing Machine', 'Cardio', 'Machine'], ['Jump Rope', 'Cardio', 'None']]

export const EXERCISES: Exercise[] = [
  ...raw.map(([name, muscle, equipment], i) => ({ id: `e${i}`, name, muscle, equipment })),
  ...cardio.map(([name, muscle, equipment], i) => ({ id: `c${i}`, name, muscle, equipment, cardio: true })),
]
export const MUSCLES = ['Chest', 'Back', 'Shoulders', 'Biceps', 'Triceps', 'Quads', 'Hamstrings', 'Glutes', 'Calves', 'Core', 'Cardio']
export const exById = (id: string) => EXERCISES.find((e) => e.id === id)