import {
  FormControl,
  FormControlError,
  FormControlErrorText,
  FormControlLabel,
  FormControlLabelText,
  Input,
  InputField,
} from "@gluestack-ui/themed";
import { Control, Controller, FieldValues, Path } from "react-hook-form";

interface FormTextInputProps<T extends FieldValues> {
  control: Control<T>;
  name: Path<T>;
  label: string;
  placeholder?: string;
  keyboardType?: "default" | "numeric" | "decimal-pad";
}

export function FormTextInput<T extends FieldValues>({
  control,
  name,
  label,
  placeholder,
  keyboardType = "default",
}: FormTextInputProps<T>) {
  return (
    <Controller
      control={control}
      name={name}
      render={({ field, fieldState }) => (
        <FormControl isInvalid={!!fieldState.error} mb="$4">
          <FormControlLabel>
            <FormControlLabelText>{label}</FormControlLabelText>
          </FormControlLabel>
          <Input borderColor="#D3D3D3" borderRadius="$md" h="$12">
            <InputField
              placeholder={placeholder}
              placeholderTextColor="#D3D3D3"
              keyboardType={keyboardType}
              value={field.value !== undefined ? String(field.value) : ""}
              onChangeText={field.onChange}
              onBlur={field.onBlur}
            />
          </Input>
          <FormControlError>
            <FormControlErrorText>
              {fieldState.error?.message}
            </FormControlErrorText>
          </FormControlError>
        </FormControl>
      )}
    />
  );
}
