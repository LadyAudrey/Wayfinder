export type DoorType = 'arched' | 'rectangular' | 'double' | 'ornate' | 'ajar';

export interface Door {
  slug: string;
  name: string;
  invitation: string;
  type: DoorType;
}

export const doors: Door[] = [
  {
    slug: 'relief',
    name: 'Relief',
    invitation: 'When was the last time you let yourself put any of it down?',
    type: 'arched',
  },
  {
    slug: 'clarity',
    name: 'Clarity',
    invitation: 'How long have you been trying to figure this out alone?',
    type: 'rectangular',
  },
  {
    slug: 'connection',
    name: 'Connection',
    invitation: 'When did you last feel actually met?',
    type: 'double',
  },
  {
    slug: 'desire',
    name: 'Desire',
    invitation: 'What are you tired of pretending not to want?',
    type: 'ornate',
  },
  {
    slug: 'aliveness',
    name: 'Aliveness',
    invitation: 'When did you last feel actually here?',
    type: 'ajar',
  },
];
