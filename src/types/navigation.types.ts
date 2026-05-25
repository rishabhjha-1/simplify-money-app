import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { MetalId } from './metal.types';

export type RootStackParamList = {
  Home: undefined;
  MetalDetails: { metal: MetalId };
};

export type HomeScreenProps = NativeStackScreenProps<
  RootStackParamList,
  'Home'
>;

export type MetalDetailsScreenProps = NativeStackScreenProps<
  RootStackParamList,
  'MetalDetails'
>;
