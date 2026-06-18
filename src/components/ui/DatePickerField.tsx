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
import Svg, { Path, Rect } from "react-native-svg";
import { Control, Controller, FieldValues, Path as FPath } from "react-hook-form";

function CalendarIcon() {
  return (
    <Svg width={30} height={30} viewBox="0 0 24 24" fill="none">
      <Rect x="3" y="4" width="18" height="18" rx="2" stroke="#D3D3D3" strokeWidth={1.5} />
      <Path d="M16 2V6M8 2V6M3 10H21" stroke="#D3D3D3" strokeWidth={1.5} strokeLinecap="round" />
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

interface DatePickerFieldProps<T extends FieldValues> {
  control: Control<T>;
  name: FPath<T>;
  label: string;
}

export function DatePickerField<T extends FieldValues>({
  control,
  name,
  label,
}: DatePickerFieldProps<T>) {
  const [open, setOpen] = useState(false);

  const formatDisplay = (value: string) => {
    if (!value) return "";
    const [y, m, d] = value.split("-");
    return `${d}/${m}/${y}`;
  };

  const dateFromValue = (value: string) => {
    if (!value) return new Date();
    const [y, m, d] = value.split("-").map(Number);
    const dt = new Date(y, m - 1, d);
    return isNaN(dt.getTime()) ? new Date() : dt;
  };

  const today = new Date().toISOString().split("T")[0];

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
              type="date"
              value={field.value ?? ""}
              max={today}
              onChange={(e) => field.onChange(e.target.value)}
              style={webInputStyle}
            />
          ) : (
            <>
              <Pressable onPress={() => setOpen(true)}>
                <Input borderColor="#D3D3D3" borderRadius="$md" h="$12" isReadOnly>
                  <InputField
                    placeholder="dd/mm/ano"
                    placeholderTextColor="#D3D3D3"
                    value={formatDisplay(field.value)}
                    editable={false}
                    pointerEvents="none"
                  />
                  <InputSlot pr="$3">
                    <CalendarIcon />
                  </InputSlot>
                </Input>
              </Pressable>

              {open && (
                <DateTimePicker
                  mode="date"
                  value={dateFromValue(field.value)}
                  maximumDate={new Date()}
                  display="spinner"
                  onChange={(_, date) => {
                    setOpen(false);
                    if (!date) return;
                    const y = date.getFullYear();
                    const m = String(date.getMonth() + 1).padStart(2, "0");
                    const d = String(date.getDate()).padStart(2, "0");
                    field.onChange(`${y}-${m}-${d}`);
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
