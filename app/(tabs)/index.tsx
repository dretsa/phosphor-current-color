import {Image} from 'expo-image';
import {Text, View, ViewStyle} from 'react-native';
import ParallaxScrollView from '@/components/parallax-scroll-view';
import {ThemedView} from '@/components/themed-view';
import {StyleSheet} from 'react-native-unistyles'
import {ThumbsUpIcon} from "phosphor-react-native/src/icons/ThumbsUp";
import {ThumbsDownIcon} from "phosphor-react-native/src/icons/ThumbsDown";
import {MagicWandIcon} from "phosphor-react-native";
import {useState} from "react";
import {RectButton} from "react-native-gesture-handler";

const styles = StyleSheet.create({
    titleContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
    },
    stepContainer: {
        gap: 8,
        marginBottom: 8,
    },
    reactLogo: {
        height: 178,
        width: 290,
        bottom: 0,
        left: 0,
        position: 'absolute',
    },
    iconGreen: {color: 'green'},
    iconRed: {color: 'red'},
    changing: {
        variants: {
            color: {
                red: {color: 'red'},
                green: {color: 'green'},
                blue: {color: 'blue'},
            }
        }
    }
})


function ChangingColor() {
    const [color, setColor] = useState<'red' | 'green' | 'blue'>('red');
    styles.useVariants({color});

    const toggle = () => {
        setColor(x => {
            if (x === 'red') {
                return 'green';
            }

            if (x === 'green') {
                return 'blue';
            }

            return 'red';
        })
    };

    return <View>
        <RectButton onPress={toggle}>
            <MagicWandIcon style={styles.changing as ViewStyle} color='currentColor'/>
            <Text style={styles.changing}>Hello world</Text>
        </RectButton>
    </View>
}

export default function HomeScreen() {
    return (
        <ParallaxScrollView
            headerBackgroundColor={{light: '#A1CEDC', dark: '#1D3D47'}}
            headerImage={
                <Image
                    source={require('@/assets/images/partial-react-logo.png')}
                    style={styles.reactLogo}
                />
            }>
            <ThemedView style={styles.stepContainer}>
                {/* style needs to be casted to ViewStyle because ViewStyle doesn't accept "color" prop */}
                <ThumbsUpIcon style={styles.iconGreen as ViewStyle} color='currentColor' weight='fill'/>
                <ThumbsDownIcon style={styles.iconRed as ViewStyle} color='currentColor' weight='fill'/>
                <ChangingColor/>
            </ThemedView>
        </ParallaxScrollView>
    );
}