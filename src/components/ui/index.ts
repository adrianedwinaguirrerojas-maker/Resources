import "./styles/theme.css";
import "./styles/base.css";
import "./styles/actions.css";
import "./styles/selection.css";
import "./styles/inputs.css";
import "./styles/containers.css";
import "./styles/navigation.css";
import "./styles/feedback.css";
import "./styles/data.css";
import "./styles/layout.css";

// tema y utilidades
export { UiTheme, UiPortal, useUiTheme } from "./UiTheme";
export type { UiThemeProps } from "./UiTheme";
export { uiPalettes } from "./palettes";
export type { UiPalette, UiMode, UiPaletteInfo } from "./palettes";
export { UiIcon, uiIconNames } from "./UiIcon";
export type { UiIconProps, UiIconName } from "./UiIcon";

// 1. acción
export {
  UiButton,
  UiIconButton,
  UiButtonGroup,
  UiFab,
  UiLink,
  UiMenu,
  UiDropdownMenu,
  UiToolbar,
  UiToolbarSeparator,
} from "./actions";
export type {
  UiButtonProps,
  UiButtonVariant,
  UiIconButtonProps,
  UiButtonGroupProps,
  UiFabProps,
  UiLinkProps,
  UiMenuItem,
  UiMenuProps,
  UiDropdownMenuProps,
  UiToolbarProps,
} from "./actions";

// 2. selección
export {
  UiCheckbox,
  UiCheckboxGroup,
  UiRadio,
  UiRadioGroup,
  UiSwitch,
  UiSelect,
  UiCombobox,
  UiSlider,
  UiChip,
  UiChipGroup,
  UiSegmentedControl,
  UiToggleGroup,
} from "./selection";
export type {
  UiOption,
  UiTone,
  UiCheckboxProps,
  UiCheckboxGroupProps,
  UiRadioProps,
  UiRadioGroupProps,
  UiSwitchProps,
  UiSelectProps,
  UiComboboxProps,
  UiSliderProps,
  UiChipProps,
  UiChipGroupProps,
  UiSegmentedControlProps,
  UiToggleGroupProps,
} from "./selection";

// 3. entrada de texto
export {
  UiInput,
  UiTextField,
  UiTextarea,
  UiSearchInput,
  UiNumberInput,
  UiPasswordInput,
  UiDatePicker,
  UiTimePicker,
  UiFileUpload,
  UiDropzone,
  UiForm,
  UiFormActions,
  UiFieldset,
} from "./inputs";
export type {
  UiInputProps,
  UiTextareaProps,
  UiSearchInputProps,
  UiNumberInputProps,
  UiPasswordInputProps,
  UiDatePickerProps,
  UiTimePickerProps,
  UiFileUploadProps,
  UiFormProps,
  UiFormValues,
  UiFieldsetProps,
} from "./inputs";
export { UiLabel, UiHelperText, UiErrorMessage, UiField } from "./field";
export type { UiLabelProps, UiHelperTextProps, UiFieldProps } from "./field";

// 4. contención y visualización
export {
  UiCard,
  UiCardHeader,
  UiCardContent,
  UiCardFooter,
  UiCardMedia,
  UiExpandableCard,
  UiAccordion,
  UiModal,
  UiDrawer,
  UiClose,
  UiPopover,
  UiTooltip,
  UiTabs,
  UiTable,
  UiList,
  UiAvatar,
  UiAvatarGroup,
  UiBadge,
  UiSkeleton,
  UiDivider,
  UiEmptyState,
} from "./containers";
export type {
  UiCardProps,
  UiAccordionItem,
  UiAccordionProps,
  UiModalProps,
  UiDrawerProps,
  UiPopoverProps,
  UiTooltipProps,
  UiTabItem,
  UiTabsProps,
  UiTableColumn,
  UiTableProps,
  UiListItem,
  UiListProps,
  UiAvatarProps,
  UiBadgeProps,
  UiSkeletonProps,
  UiDividerProps,
  UiEmptyStateProps,
} from "./containers";

// 5. navegación
export {
  UiNavbar,
  UiSidebar,
  UiBreadcrumbs,
  UiPagination,
  UiStepper,
  UiCommandPalette,
} from "./navigation";
export type {
  UiNavbarProps,
  UiNavLink,
  UiSidebarProps,
  UiSidebarItem,
  UiBreadcrumbsProps,
  UiPaginationProps,
  UiStepperProps,
  UiStep,
  UiCommandPaletteProps,
  UiCommand,
} from "./navigation";

// 6. feedback
export {
  UiAlert,
  UiBanner,
  UiProgressBar,
  UiProgressCircle,
  UiSpinner,
  UiLoader,
  UiToastProvider,
  useUiToast,
} from "./feedback";
export type {
  UiAlertProps,
  UiBannerProps,
  UiProgressBarProps,
  UiSpinnerProps,
  UiToastOptions,
} from "./feedback";

// 7. visualización de datos
export {
  UiChart,
  UiStat,
  UiTimeline,
  UiDescriptions,
  UiDefinitionList,
} from "./dataviz";
export type {
  UiChartProps,
  UiChartDatum,
  UiChartSeries,
  UiStatProps,
  UiTimelineItem,
  UiTimelineProps,
  UiDescriptionsProps,
  UiDescriptionItem,
} from "./dataviz";
export { UiCalendar } from "./calendar";
export type { UiCalendarProps, UiCalendarMarker } from "./calendar";
export { UiDataGrid } from "./datagrid";
export type { UiDataGridProps, UiDataGridColumn } from "./datagrid";

// 8. layout
export {
  UiContainer,
  UiGrid,
  UiGridItem,
  UiStack,
  UiFlex,
  UiBox,
  UiAspectRatio,
  UiSpacer,
} from "./layout";
export type {
  UiContainerProps,
  UiGridProps,
  UiGridItemProps,
  UiStackProps,
  UiBoxProps,
  UiAspectRatioProps,
  UiSpacerProps,
} from "./layout";

// documentación (la usa la página de componentes)
export { default as UiDocumentation } from "./docs/UiDocumentation";
export { uiDocCatalog, uiDocCategories } from "./docs/catalog";
export type { UiDocEntry, UiDocCategory } from "./docs/catalog";
