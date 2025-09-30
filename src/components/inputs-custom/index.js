import React, {Component, useState} from 'react';
import {
  Text,
  TouchableOpacity,
  Image,
  View,
  Dimensions,
  StyleSheet,
  TextInput,
  Platform,
  Keyboard,
} from 'react-native';
import {Icon} from 'react-native-elements';
import {responsiveFontSize} from 'react-native-responsive-dimensions';
import CountryPicker from 'react-native-country-picker-modal';
import {AppImages} from '../../assets/Images';
const {height, width} = Dimensions.get('screen');
import {AppColor} from '../../constants/Colors';
import styles from './styles';
export const Input = ({
  marginT,
  label,
  showError,
  value,
  onChangeText,
  secure,
  autoCapitalize,
  keyboardType,
  setHeight,
}) => {
  return (
    <View style={{marginTop: marginT ? marginT : height * 0.019}}>
      <Text style={styles.inputText}>{label}</Text>
      <TextInput
        style={[
          styles.textInput,
          {borderBottomColor: showError ? 'red' : AppColor.defaultBackground},
        ]}
        value={value}
        onChangeText={text => {
          onChangeText(text?.replace(/\s+/g, ' '));
        }}
        secureTextEntry={secure}
        autoCapitalize={autoCapitalize}
        keyboardType={keyboardType}
        onFocus={() => {
          setHeight();
        }}
      />
    </View>
  );
};

export const EditProfileInput = ({
  marginT,
  label,
  showError,
  value,
  onChangeText,
  secure,
  autoCapitalize,
  keyboardType,
  setHeight,
  isVerified,
  noteditable,
  inputStyle,
  showArrow = true,
}) => {
  return (
    <View
      style={{
        marginTop: marginT ? marginT : height * 0.019,
        borderBottomColor: 'grey',
        borderBottomWidth: 0.5,
        paddingVertical: '1%',
      }}>
      <Text style={styles.editInputText}>{label}</Text>
      <View style={styles.editInputOuter}>
        <TextInput
          // editable={edit ? 'false' : 'true' }
          style={[
            styles.textInput2,
            inputStyle,
            {borderBottomColor: showError ? 'red' : AppColor.defaultBackground},
          ]}
          value={value}
          onChangeText={text => {
            onChangeText(text?.replace(/\s+/g, ' '));
          }}
          secureTextEntry={secure}
          keyboardType={keyboardType}
          onFocus={() => {
            setHeight();
          }}
          editable={noteditable ? false : true}

          // isFocused={()=>{}}
        />
        <View
          style={{
            flexDirection: 'row',
          }}>
          {isVerified ? (
            <Text style={styles.verifiedText}>Verified </Text>
          ) : null}
          {/* <Image
                        source={AppImages.forwardArrow}
                        style={styles.arrowStyle}
                    /> */}
          {showArrow === true ? (
            <Icon
              type="font-awesome-5"
              name="chevron-right"
              size={responsiveFontSize(2.5)}
              color={AppColor.defaultBackground}
            />
          ) : null}
        </View>
      </View>
    </View>
  );
};

export const InputPhone = ({
  showError,
  value,
  onChangeText,
  secure,
  autoCapitalize,
  keyboardType,
  setHeight,
}) => {
  return (
    <View style={styles.toppMargin}>
      <TextInput
        style={[
          styles.textInput,
          {borderBottomColor: showError ? 'red' : AppColor.defaultBackground},
        ]}
        value={value}
        onChangeText={text => {
          onChangeText(text?.replace(/\s+/g, ' '));
        }}
        secureTextEntry={secure}
        keyboardType={keyboardType}
        onFocus={() => {
          setHeight();
        }}
        // isFocused={()=>{}}
      ></TextInput>
    </View>
  );
};

export const InputDate = ({
  label,
  value,
  onChangeText,
  secure,
  setHeight,
  month,
  onChangeMonth,
  year,
  onChangeYear,
}) => {
  return (
    <View style={styles.toppMargin}>
      <Text style={styles.inputText}>{label}</Text>
      <View
        style={[
          styles.textInput,
          {
            flexDirection: 'row',
          },
        ]}>
        <TextInput
          style={styles.dateInput}
          value={value}
          onChangeText={text => {
            onChangeText(text);
            if (text.length == 2) {
              this.secondTextInput.focus();
            }
          }}
          secureTextEntry={secure}
          keyboardType={'phone-pad'}
          onFocus={() => {
            setHeight();
          }}
          placeholder={'dd'}
          placeholderTextColor={'#A9A9A9'}
          // isFocused={()=>{}}
        ></TextInput>
        <Text style={styles.sleshLine}>.</Text>
        <TextInput
          // ref={ this.secondTextInput }

          ref={input => {
            this.secondTextInput = input;
          }}
          style={styles.dateInput}
          value={month}
          onChangeText={text => {
            onChangeMonth(text);
            if (text.length == 2) {
              this.thirdTextInput.focus();
            }
          }}
          secureTextEntry={secure}
          keyboardType={'phone-pad'}
          onFocus={() => {
            setHeight();
          }}
          placeholder={'mm'}
          placeholderTextColor={'#A9A9A9'}
          // isFocused={()=>{}}
        ></TextInput>
        <Text style={styles.sleshLine}>.</Text>
        <TextInput
          //    ref={ this.thirdTextInput}
          ref={input => {
            this.thirdTextInput = input;
          }}
          style={styles.dateInput}
          value={year}
          onChangeText={text => {
            onChangeYear(text);
          }}
          secureTextEntry={secure}
          keyboardType={'phone-pad'}
          onFocus={() => {
            setHeight();
          }}
          placeholder={'yyyy'}
          placeholderTextColor={'#A9A9A9'}></TextInput>
      </View>
    </View>
  );
};

export const CountryPickerInput = ({
  onSelect,
  countryNameCode,
  callingCode,
  value,
  onChangeText,
}) => {
  const [showCountryPicker, setShowCountryPicker] = useState(false);
  return (
    <View style={styles.countryPickerInputContainer}>
      <TouchableOpacity
        style={styles.countryCodeContainer}
        onPress={() => setShowCountryPicker(true)}>
        <CountryPicker
          onSelect={onSelect}
          cca2={countryNameCode}
          translation="eng"
          visible={showCountryPicker}
          countryCode={countryNameCode}
          withCallingCode={true}
          withFilter={true}
          withFlag={true}
          onClose={() => setShowCountryPicker(false)}
        />
        <Text style={styles.countryCodeText}>{callingCode}</Text>
      </TouchableOpacity>
      <TextInput
        placeholder="Phone Number"
        style={styles.phoneInputText}
        placeholderTextColor="grey"
        keyboardType="number-pad"
        value={value}
        onChangeText={onChangeText}
        returnKeyType="done"
      />
    </View>
  );
};
export const PasswordInput = ({
  value,
  onChangeText,
  secureTextEntry,
  onShowPasswordIconPress,
  placeholder,
}) => {
  return (
    <View style={styles.countryPickerInputContainer}>
      <Icon
        type="fontisto"
        name="locked"
        color="grey"
        size={responsiveFontSize(2.5)}
      />
      <TextInput
        placeholder={placeholder ? placeholder : 'Password'}
        style={styles.passwordInputText}
        placeholderTextColor="grey"
        value={value}
        onChangeText={onChangeText}
        secureTextEntry={secureTextEntry}
        returnKeyType="done"
      />
      <TouchableOpacity onPress={onShowPasswordIconPress}>
        <Icon
          type="ionicon"
          name={secureTextEntry ? 'eye-off-outline' : 'eye-outline'}
          color="grey"
          size={responsiveFontSize(3)}
        />
      </TouchableOpacity>
    </View>
  );
};

export const TextInputWithIcon = ({
  value,
  onChangeText,
  iconType,
  iconName,
  placeholder,
  keyboardType,
}) => {
  return (
    <View style={styles.countryPickerInputContainer}>
      <Icon
        type={iconType}
        name={iconName}
        color="grey"
        size={responsiveFontSize(2.5)}
      />
      <TextInput
        placeholder={placeholder}
        style={styles.passwordInputText}
        placeholderTextColor="grey"
        value={value}
        onChangeText={text => {
          onChangeText(text?.replace(/\s+/g, ' '));
        }}
        returnKeyType="done"
        keyboardType={keyboardType}
      />
    </View>
  );
};
export const TextInputNoIcon = ({
  value,
  onChangeText,
  placeholder,
  keyboardType,
  style,
  maxLength,
  multiline = false,
  autoCapitalize,
  placeholderTextColor,
  textInputStyle,
  editable,
}) => {
  return (
    <View style={[styles.countryPickerInputContainer, style]}>
      <TextInput
        placeholder={placeholder}
        style={[styles.passwordInputText, textInputStyle]}
        placeholderTextColor={
          placeholderTextColor ? placeholderTextColor : 'grey'
        }
        value={value}
        onChangeText={text => {
          onChangeText(text?.replace(/\s+/g, ' '));
        }}
        returnKeyType="done"
        keyboardType={keyboardType}
        maxLength={maxLength}
        // autoCapitalize="characters"
        // autoCapitalize="words"
        autoCapitalize={autoCapitalize}
        numberOfLines={5}
        blurOnSubmit={false}
        onSubmitEditing={e => {
          // console.log("🚀 ~ file: index.js:317 ~ TextInputNoIcon ~ e.nativeEvent.key:", e)
          // if (e.nativeEvent.key == "Enter") {
          Keyboard.dismiss();
          // }
        }}
        multiline={multiline ? multiline : false}
        editable={editable == false ? false : true}
      />
    </View>
  );
};
