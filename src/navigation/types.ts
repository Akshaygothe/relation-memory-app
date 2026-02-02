export type RootStackParamList = {
  Home: undefined;
  PersonDetail: {
    personId: string;
    name: string;
  };
  InteractionDetail: {
    personId: string;
    personName: string;
    interactionId?: string;
  };
};
