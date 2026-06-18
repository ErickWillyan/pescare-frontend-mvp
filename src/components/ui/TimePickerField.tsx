import {
  FormControl,
  FormControlError,
  FormControlErrorText,
  FormControlLabel,
  FormControlLabelText,
  Input,
  InputField,
  InputSlot,
} from "@gluestack-ui/themed";
import { useState } from "react";
import { Platform, Pressable } from "react-native";
import DateTimePicker from "@react-native-community/datetimepicker";
import Svg, { Circle, Path } from "react-native-svg";
import { Control, Controller, FieldValues, Path as FPath } from "react-hook-form";

function ClockIcon() {
  return (
    <Svg width={30} height={30} viewBox="0 0 24 24" fill="none">
      <Circle cx="12" cy="12" r="9" stroke="#D3D3D3" strokeWidth={1.5} />
      <Path
        d="M12 7V12L15 14"
        stroke="#D3D3D3"
        strokeWidth={1.5}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}

const webInputStyle: React.CSSProperties = {
  width: "100%",
  padding: "12px",
  border: "1px solid #D3D3D3",
  borderRadius: 6,
  fontSize: 16,
  fontFamily: "Sora, inherit",
  outline: "none",
  color: "#1a1a1a",
  backgroundColor: "#fff",
  boxSizing: "border-box",
  height: 48,
};

interface TimePickerFieldProps<T extends FieldValues> {
  control: Control<T>;
  name: FPath<T>;
  label: string;
}

export function TimePickerField<T extends FieldValues>({
  control,
  name,
  label,
}: TimePickerFieldProps<T>) {
  const [open, setOpen] = useState(false);

  const dateFromTime = (value: string) => {
    const dt = new Date();
    if (value && value.includes(":")) {
      const [h, m] = value.split(":").map(Number);
      dt.setHours(h, m, 0, 0);
    } else {
      dt.setHours(0, 0, 0, 0);
    }
    return dt;
  };

  return (
    <Controller
      control={control}
      name={name}
      render={({ field, fieldState }) => (
        <FormControl isInvalid={!!fieldState.error} mb="$4">
          <FormControlLabel>
            <FormControlLabelText>{label}</FormControlLabelText>
          </FormControlLabel>

          {Platform.OS === "web" ? (
            <input
              type="time"
              value={field.value ?? ""}
              onChange={(e) => field.onChange(e.target.value)}
              style={webInputStyle}
            />
          ) : (
            <>
              <Pressable onPress={() => setOpen(true)}>
                <Input borderColor="#D3D3D3" borderRadius="$md" h="$12" isReadOnly>
                  <InputField
                    placeholder="00:00"
                    placeholderTextColor="#D3D3D3"
                    value={field.value ?? ""}
                    editable={false}
                    pointerEvents="none"
                  />
                  <InputSlot pr="$3">
                    <ClockIcon />
                  </InputSlot>
                </Input>
              </Pressable>

              {open && (
                <DateTimePicker
                  mode="time"
                  value={dateFromTime(field.value)}
                  is24Hour
                  display="spinner"
                  onChange={(_, date) => {
                    setOpen(false);
                    if (!date) return;
                    const h = String(date.getHours()).padStart(2, "0");
                    const m = String(date.getMinutes()).padStart(2, "0");
                    field.onChange(`${h}:${m}`);
                  }}
                />
              )}
            </>
          )}

          <FormControlError>
            <FormControlErrorText>{fieldState.error?.message}</FormControlErrorText>
          </FormControlError>
        </FormControl>
      )}
    />
  );
}
