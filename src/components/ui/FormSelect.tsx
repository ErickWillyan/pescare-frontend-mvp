import {
  Box,
  ChevronDownIcon,
  FormControl,
  FormControlError,
  FormControlErrorText,
  FormControlLabel,
  FormControlLabelText,
  Select,
  SelectBackdrop,
  SelectContent,
  SelectDragIndicator,
  SelectDragIndicatorWrapper,
  SelectIcon,
  SelectItem,
  SelectPortal,
  SelectTrigger,
  Text,
} from "@gluestack-ui/themed";
import { Control, Controller, FieldValues, Path } from "react-hook-form";

export interface SelectOption {
  label: string;
  value: string;
}

interface FormSelectProps<T extends FieldValues> {
  control: Control<T>;
  name: Path<T>;
  label: string;
  placeholder?: string;
  options: SelectOption[];
  parseAsNumber?: boolean;
}

export function FormSelect<T extends FieldValues>({
  control,
  name,
  label,
  placeholder = "Selecione uma opção",
  options,
  parseAsNumber = true,
}: FormSelectProps<T>) {
  return (
    <Controller
      control={control}
      name={name}
      render={({ field, fieldState }) => (
        <FormControl isInvalid={!!fieldState.error} mb="$4">
          <FormControlLabel>
            <FormControlLabelText>{label}</FormControlLabelText>
          </FormControlLabel>
          <Select
            selectedValue={
              field.value !== undefined && field.value !== null
                ? String(field.value)
                : undefined
            }
            onValueChange={(value) =>
              field.onChange(parseAsNumber ? Number(value) : value)
            }
          >
            <SelectTrigger
              borderColor="#D3D3D3"
              borderRadius="$md"
              h="$12"
            >
              <Box flex={1} px="$3" justifyContent="center">
                {(() => {
                  const selected = options.find(
                    (o) =>
                      o.value ===
                      (field.value !== undefined && field.value !== null
                        ? String(field.value)
                        : undefined)
                  );
                  return (
                    <Text
                      fontSize="$sm"
                      color={selected ? "$textDark900" : undefined}
                      style={!selected ? { color: "#D3D3D3" } : undefined}
                    >
                      {selected?.label ?? placeholder}
                    </Text>
                  );
                })()}
              </Box>
              <SelectIcon as={ChevronDownIcon} mr="$3" />
            </SelectTrigger>
            <SelectPortal>
              <SelectBackdrop />
              <SelectContent>
                <SelectDragIndicatorWrapper>
                  <SelectDragIndicator />
                </SelectDragIndicatorWrapper>
                {options.map((option) => (
                  <SelectItem
                    key={option.value}
                    label={option.label}
                    value={option.value}
                  />
                ))}
              </SelectContent>
            </SelectPortal>
          </Select>
          <FormControlError>
            <FormControlErrorText>
              {fieldState.error?.message as string}
            </FormControlErrorText>
          </FormControlError>
        </FormControl>
      )}
    />
  );
}
