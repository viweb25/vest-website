'use client';

import { Checkbox } from "@/components/ui/checkbox";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
} from "@/components/ui/command";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { cn } from "@/lib/utils";
import {
  Calendar,
  CalendarPlus,
  Check,
  Circle,
  CircleAlert,
  CircleCheck,
  CircleDashed,
  CircleDotDashed,
  CircleEllipsis,
  CircleX,
  Cpu,
  Code,
  Layers,
  Plus,
  SignalHigh,
  SignalLow,
  SignalMedium,
  Tag,
  UserCircle,
  X,
} from "lucide-react";
import { Dispatch, SetStateAction, useRef, useState, useEffect } from "react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { AnimatePresence, motion } from "framer-motion";

interface AnimateChangeInHeightProps {
  children: React.ReactNode;
  className?: string;
}

export const AnimateChangeInHeight: React.FC<AnimateChangeInHeightProps> = ({
  children,
  className,
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [height, setHeight] = useState<number | "auto">("auto");

  useEffect(() => {
    if (containerRef.current) {
      const resizeObserver = new ResizeObserver((entries) => {
        const observedHeight = entries[0].contentRect.height;
        setHeight(observedHeight);
      });

      resizeObserver.observe(containerRef.current);

      return () => {
        resizeObserver.disconnect();
      };
    }
  }, []);

  return (
    <motion.div
      className={cn(className, "overflow-hidden")}
      style={{ height }}
      animate={{ height }}
      transition={{ duration: 0.1, damping: 20, ease: "easeIn" }}
    >
      <div ref={containerRef}>{children}</div>
    </motion.div>
  );
};

export enum FilterType {
  CATEGORY = "Category",
  STATUS = "Status",
  LABELS = "Labels",
  PRIORITY = "Priority",
  ASSIGNEE = "Assignee",
  DUE_DATE = "Due date",
  CREATED_DATE = "Created date",
  UPDATED_DATE = "Updated date",
}

export enum Category {
  HARDWARE = "Hardware",
  SOFTWARE = "Software",
}

export enum FilterOperator {
  IS = "is",
  IS_NOT = "is not",
  IS_ANY_OF = "is any of",
  INCLUDE = "include",
  DO_NOT_INCLUDE = "do not include",
  INCLUDE_ALL_OF = "include all of",
  INCLUDE_ANY_OF = "include any of",
  EXCLUDE_ALL_OF = "exclude all of",
  EXCLUDE_IF_ANY_OF = "exclude if any of",
  BEFORE = "before",
  AFTER = "after",
}

export enum Status {
  BACKLOG = "Backlog",
  TODO = "Todo",
  IN_PROGRESS = "In Progress",
  IN_REVIEW = "In Review",
  DONE = "Done",
  CANCELLED = "Cancelled",
}

export enum Assignee {
  ANDREW_LUO = "Andrew Luo",
  NO_ASSIGNEE = "No assignee",
}

export enum Labels {
  HARDWARE = "Hardware",
  SOFTWARE = "Software",
  MODULAR_DAQ = "Modular DAQ",
  EMBEDDED_RT_FPGA = "Embedded RT & FPGA",
  HIGH_SPEED_TEST = "High-Speed Test",
  DEVELOPMENT_SUITE = "Development Suite",
  ENTERPRISE = "Enterprise",
  SAAS = "SaaS",
  MOBILE = "Mobile",
  INDUSTRIAL = "Industrial",
  AUTOMATION = "Automation",
  LABVIEW = "LabVIEW",
}

export enum Priority {
  URGENT = "Urgent",
  HIGH = "High",
  MEDIUM = "Medium",
  LOW = "Low",
}

export enum DueDate {
  IN_THE_PAST = "in the past",
  IN_24_HOURS = "24 hours from now",
  IN_3_DAYS = "3 days from now",
  IN_1_WEEK = "1 week from now",
  IN_1_MONTH = "1 month from now",
  IN_3_MONTHS = "3 months from now",
}

export type FilterOption = {
  name: FilterType | Category | Status | Assignee | Labels | Priority | DueDate;
  icon: React.ReactNode | undefined;
  label?: string;
};

export type Filter = {
  id: string;
  type: FilterType;
  operator: FilterOperator;
  value: string[];
};

export const FilterIcon = ({
  type,
}: {
  type: FilterType | Category | Status | Assignee | Labels | Priority;
}) => {
  switch (type) {
    case FilterType.CATEGORY:
      return <Layers className="size-3.5 text-blue-600" />;
    case Category.HARDWARE:
      return <Cpu className="size-3.5 text-amber-600" />;
    case Category.SOFTWARE:
      return <Code className="size-3.5 text-emerald-600" />;
    case Assignee.ANDREW_LUO:
      return (
        <Avatar className="size-3.5 rounded-full text-[9px] text-white">
          <AvatarFallback className="bg-orange-300">AL</AvatarFallback>
        </Avatar>
      );
    case Assignee.NO_ASSIGNEE:
      return <UserCircle className="size-3.5" />;
    case FilterType.STATUS:
      return <CircleDashed className="size-3.5" />;
    case FilterType.ASSIGNEE:
      return <UserCircle className="size-3.5" />;
    case FilterType.LABELS:
      return <Tag className="size-3.5" />;
    case FilterType.PRIORITY:
      return <SignalHigh className="size-3.5" />;
    case FilterType.DUE_DATE:
      return <Calendar className="size-3.5" />;
    case FilterType.CREATED_DATE:
      return <CalendarPlus className="size-3.5" />;
    case FilterType.UPDATED_DATE:
      return <Calendar className="size-3.5" />;
    case Status.BACKLOG:
      return <CircleDashed className="size-3.5 text-muted-foreground" />;
    case Status.TODO:
      return <Circle className="size-3.5 text-primary" />;
    case Status.IN_PROGRESS:
      return <CircleDotDashed className="size-3.5 text-yellow-400" />;
    case Status.IN_REVIEW:
      return <CircleEllipsis className="size-3.5 text-green-400" />;
    case Status.DONE:
      return <CircleCheck className="size-3.5 text-blue-400" />;
    case Status.CANCELLED:
      return <CircleX className="size-3.5 text-muted-foreground" />;
    case Priority.URGENT:
      return <CircleAlert className="size-3.5" />;
    case Priority.HIGH:
      return <SignalHigh className="size-3.5" />;
    case Priority.MEDIUM:
      return <SignalMedium className="size-3.5" />;
    case Priority.LOW:
      return <SignalLow className="size-3.5" />;
    case Labels.HARDWARE:
      return <Cpu className="size-3.5 text-amber-500" />;
    case Labels.SOFTWARE:
      return <Code className="size-3.5 text-emerald-500" />;
    case Labels.MODULAR_DAQ:
      return <div className="bg-orange-500 rounded-full size-2.5" />;
    case Labels.EMBEDDED_RT_FPGA:
      return <div className="bg-blue-500 rounded-full size-2.5" />;
    case Labels.HIGH_SPEED_TEST:
      return <div className="bg-purple-500 rounded-full size-2.5" />;
    case Labels.DEVELOPMENT_SUITE:
      return <div className="bg-indigo-500 rounded-full size-2.5" />;
    case Labels.ENTERPRISE:
      return <div className="bg-emerald-500 rounded-full size-2.5" />;
    case Labels.SAAS:
      return <div className="bg-cyan-500 rounded-full size-2.5" />;
    case Labels.MOBILE:
      return <div className="bg-pink-500 rounded-full size-2.5" />;
    case Labels.INDUSTRIAL:
      return <div className="bg-amber-600 rounded-full size-2.5" />;
    case Labels.AUTOMATION:
      return <div className="bg-teal-500 rounded-full size-2.5" />;
    case Labels.LABVIEW:
      return <div className="bg-yellow-500 rounded-full size-2.5" />;
    default:
      return <Tag className="size-3.5" />;
  }
};

export const categoryFilterOptions: FilterOption[] = Object.values(Category).map(
  (cat) => ({
    name: cat,
    icon: <FilterIcon type={cat} />,
  })
);

export const statusFilterOptions: FilterOption[] = Object.values(Status).map(
  (status) => ({
    name: status,
    icon: <FilterIcon type={status} />,
  })
);

export const assigneeFilterOptions: FilterOption[] = Object.values(
  Assignee
).map((assignee) => ({
  name: assignee,
  icon: <FilterIcon type={assignee} />,
}));

export const labelFilterOptions: FilterOption[] = Object.values(Labels).map(
  (label) => ({
    name: label,
    icon: <FilterIcon type={label} />,
  })
);

export const priorityFilterOptions: FilterOption[] = Object.values(
  Priority
).map((priority) => ({
  name: priority,
  icon: <FilterIcon type={priority} />,
}));

export const dateFilterOptions: FilterOption[] = Object.values(DueDate).map(
  (date) => ({
    name: date,
    icon: undefined,
  })
);

export const filterViewToFilterOptions: Record<FilterType, FilterOption[]> = {
  [FilterType.CATEGORY]: categoryFilterOptions,
  [FilterType.STATUS]: statusFilterOptions,
  [FilterType.ASSIGNEE]: assigneeFilterOptions,
  [FilterType.LABELS]: labelFilterOptions,
  [FilterType.PRIORITY]: priorityFilterOptions,
  [FilterType.DUE_DATE]: dateFilterOptions,
  [FilterType.CREATED_DATE]: dateFilterOptions,
  [FilterType.UPDATED_DATE]: dateFilterOptions,
};

export const filterViewOptions: FilterOption[][] = [
  [
    {
      name: FilterType.CATEGORY,
      icon: <FilterIcon type={FilterType.CATEGORY} />,
    },
    {
      name: FilterType.LABELS,
      icon: <FilterIcon type={FilterType.LABELS} />,
    },
    {
      name: FilterType.STATUS,
      icon: <FilterIcon type={FilterType.STATUS} />,
    },
    {
      name: FilterType.PRIORITY,
      icon: <FilterIcon type={FilterType.PRIORITY} />,
    },
  ],
  [
    {
      name: FilterType.ASSIGNEE,
      icon: <FilterIcon type={FilterType.ASSIGNEE} />,
    },
    {
      name: FilterType.DUE_DATE,
      icon: <FilterIcon type={FilterType.DUE_DATE} />,
    },
    {
      name: FilterType.CREATED_DATE,
      icon: <FilterIcon type={FilterType.CREATED_DATE} />,
    },
    {
      name: FilterType.UPDATED_DATE,
      icon: <FilterIcon type={FilterType.UPDATED_DATE} />,
    },
  ],
];

const filterOperators = ({
  filterType,
  filterValues,
}: {
  filterType: FilterType;
  filterValues: string[];
}) => {
  switch (filterType) {
    case FilterType.CATEGORY:
    case FilterType.STATUS:
    case FilterType.ASSIGNEE:
    case FilterType.PRIORITY:
      if (Array.isArray(filterValues) && filterValues.length > 1) {
        return [FilterOperator.IS_ANY_OF, FilterOperator.IS_NOT];
      } else {
        return [FilterOperator.IS, FilterOperator.IS_NOT];
      }
    case FilterType.LABELS:
      if (Array.isArray(filterValues) && filterValues.length > 1) {
        return [
          FilterOperator.INCLUDE_ANY_OF,
          FilterOperator.INCLUDE_ALL_OF,
          FilterOperator.EXCLUDE_ALL_OF,
          FilterOperator.EXCLUDE_IF_ANY_OF,
        ];
      } else {
        return [FilterOperator.INCLUDE, FilterOperator.DO_NOT_INCLUDE];
      }
    case FilterType.DUE_DATE:
    case FilterType.CREATED_DATE:
    case FilterType.UPDATED_DATE:
      if (filterValues?.includes(DueDate.IN_THE_PAST)) {
        return [FilterOperator.IS, FilterOperator.IS_NOT];
      } else {
        return [FilterOperator.BEFORE, FilterOperator.AFTER];
      }
    default:
      return [];
  }
};

const FilterOperatorDropdown = ({
  filterType,
  operator,
  filterValues,
  setOperator,
}: {
  filterType: FilterType;
  operator: FilterOperator;
  filterValues: string[];
  setOperator: (operator: FilterOperator) => void;
}) => {
  const operators = filterOperators({ filterType, filterValues });
  return (
    <DropdownMenu>
      <DropdownMenuTrigger className="bg-slate-100 hover:bg-slate-200 border-y border-slate-200 px-2 py-1 text-slate-700 hover:text-slate-900 transition shrink-0 text-xs font-medium outline-none">
        {operator}
      </DropdownMenuTrigger>
      <DropdownMenuContent align="start" className="w-fit min-w-fit shadow-md">
        {operators.map((op) => (
          <DropdownMenuItem
            key={op}
            onClick={() => setOperator(op)}
            className="text-xs cursor-pointer"
          >
            {op}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

const FilterValueCombobox = ({
  filterType,
  filterValues,
  setFilterValues,
}: {
  filterType: FilterType;
  filterValues: string[];
  setFilterValues: (filterValues: string[]) => void;
}) => {
  const [open, setOpen] = useState(false);
  const [commandInput, setCommandInput] = useState("");
  const commandInputRef = useRef<HTMLInputElement>(null);
  const options = filterViewToFilterOptions[filterType] || [];
  const nonSelectedFilterValues = options.filter(
    (filter) => !filterValues.includes(filter.name)
  );

  return (
    <Popover
      open={open}
      onOpenChange={(open) => {
        setOpen(open);
        if (!open) {
          setTimeout(() => {
            setCommandInput("");
          }, 200);
        }
      }}
    >
      <PopoverTrigger
        className="rounded-none px-2 py-1 bg-slate-100 hover:bg-slate-200 border-y border-slate-200 transition text-slate-800 hover:text-slate-950 shrink-0 text-xs font-semibold outline-none"
      >
        <div className="flex gap-1.5 items-center">
          {filterType !== FilterType.PRIORITY && (
            <div
              className={cn(
                "flex items-center flex-row",
                filterType === FilterType.LABELS ? "-space-x-1" : "-space-x-1.5"
              )}
            >
              <AnimatePresence mode="popLayout">
                {filterValues?.slice(0, 3).map((value) => (
                  <motion.div
                    key={value}
                    initial={{ opacity: 0, x: -6 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -6 }}
                    transition={{ duration: 0.15 }}
                  >
                    <FilterIcon type={value as Category} />
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          )}
          <span>
            {filterValues?.length === 1
              ? filterValues?.[0]
              : `${filterValues?.length} selected`}
          </span>
        </div>
      </PopoverTrigger>
      <PopoverContent className="w-[210px] p-0 shadow-lg">
        <AnimateChangeInHeight>
          <Command>
            <CommandInput
              placeholder={`Search ${filterType.toLowerCase()}...`}
              className="h-8 text-xs"
              value={commandInput}
              onInputCapture={(e) => {
                setCommandInput(e.currentTarget.value);
              }}
              ref={commandInputRef}
            />
            <CommandList>
              <CommandEmpty>No results found.</CommandEmpty>
              <CommandGroup>
                {filterValues.map((value) => (
                  <CommandItem
                    key={value}
                    className="group flex gap-2 items-center text-xs py-1.5 cursor-pointer"
                    onSelect={() => {
                      setFilterValues(filterValues.filter((v) => v !== value));
                      setTimeout(() => {
                        setCommandInput("");
                      }, 200);
                    }}
                  >
                    <Checkbox checked={true} className="size-3.5" />
                    <FilterIcon type={value as Category} />
                    <span className="font-medium">{value}</span>
                  </CommandItem>
                ))}
              </CommandGroup>
              {nonSelectedFilterValues?.length > 0 && (
                <>
                  <CommandSeparator />
                  <CommandGroup>
                    {nonSelectedFilterValues.map((filter: FilterOption) => (
                      <CommandItem
                        className="group flex gap-2 items-center text-xs py-1.5 cursor-pointer"
                        key={filter.name}
                        value={filter.name}
                        onSelect={(currentValue: string) => {
                          setFilterValues([...filterValues, currentValue]);
                          setTimeout(() => {
                            setCommandInput("");
                          }, 200);
                        }}
                      >
                        <Checkbox
                          checked={false}
                          className="size-3.5 opacity-40 group-hover:opacity-100"
                        />
                        {filter.icon}
                        <span className="text-slate-800">
                          {filter.name}
                        </span>
                        {filter.label && (
                          <span className="text-slate-400 text-[10px] ml-auto">
                            {filter.label}
                          </span>
                        )}
                      </CommandItem>
                    ))}
                  </CommandGroup>
                </>
              )}
            </CommandList>
          </Command>
        </AnimateChangeInHeight>
      </PopoverContent>
    </Popover>
  );
};

const FilterValueDateCombobox = ({
  filterType,
  filterValues,
  setFilterValues,
}: {
  filterType: FilterType;
  filterValues: string[];
  setFilterValues: (filterValues: string[]) => void;
}) => {
  const [open, setOpen] = useState(false);
  const [commandInput, setCommandInput] = useState("");
  const commandInputRef = useRef<HTMLInputElement>(null);
  const options = filterViewToFilterOptions[filterType] || [];

  return (
    <Popover
      open={open}
      onOpenChange={(open) => {
        setOpen(open);
        if (!open) {
          setTimeout(() => {
            setCommandInput("");
          }, 200);
        }
      }}
    >
      <PopoverTrigger
        className="rounded-none px-2 py-1 bg-slate-100 hover:bg-slate-200 border-y border-slate-200 transition text-slate-800 hover:text-slate-950 shrink-0 text-xs font-semibold outline-none"
      >
        {filterValues?.[0] || "Select date"}
      </PopoverTrigger>
      <PopoverContent className="w-fit p-0 shadow-lg">
        <AnimateChangeInHeight>
          <Command>
            <CommandInput
              placeholder={filterType}
              className="h-8 text-xs"
              value={commandInput}
              onInputCapture={(e) => {
                setCommandInput(e.currentTarget.value);
              }}
              ref={commandInputRef}
            />
            <CommandList>
              <CommandEmpty>No results found.</CommandEmpty>
              <CommandGroup>
                {options.map((filter: FilterOption) => (
                  <CommandItem
                    className="group flex gap-2 items-center text-xs py-1.5 cursor-pointer"
                    key={filter.name}
                    value={filter.name}
                    onSelect={(currentValue: string) => {
                      setFilterValues([currentValue]);
                      setTimeout(() => {
                        setCommandInput("");
                      }, 200);
                      setOpen(false);
                    }}
                  >
                    <span>{filter.name}</span>
                    <Check
                      className={cn(
                        "ml-auto size-3.5",
                        filterValues.includes(filter.name)
                          ? "opacity-100"
                          : "opacity-0"
                      )}
                    />
                  </CommandItem>
                ))}
              </CommandGroup>
            </CommandList>
          </Command>
        </AnimateChangeInHeight>
      </PopoverContent>
    </Popover>
  );
};

export default function Filters({
  filters,
  setFilters,
}: {
  filters: Filter[];
  setFilters: Dispatch<SetStateAction<Filter[]>>;
}) {
  const [addOpen, setAddOpen] = useState(false);

  const availableFilterTypes = Object.values(FilterType).filter(
    (type) => !filters.some((f) => f.type === type)
  );

  const addFilter = (type: FilterType) => {
    const defaultVal = filterViewToFilterOptions[type]?.[0]?.name;
    const newFilter: Filter = {
      id: Math.random().toString(36).substring(2, 9),
      type,
      operator: FilterOperator.IS,
      value: defaultVal ? [defaultVal as string] : [],
    };
    setFilters((prev) => [...prev, newFilter]);
    setAddOpen(false);
  };

  return (
    <div className="flex flex-wrap items-center gap-2">
      {/* Active Linear Filter Chips */}
      {filters
        .filter((filter) => filter.value?.length > 0)
        .map((filter) => (
          <div key={filter.id} className="flex gap-[1px] items-center text-xs shadow-sm">
            <div className="flex gap-1.5 shrink-0 rounded-l-md bg-slate-100 border border-slate-200 px-2 py-1 items-center font-medium text-slate-700">
              <FilterIcon type={filter.type} />
              <span>{filter.type}</span>
            </div>
            <FilterOperatorDropdown
              filterType={filter.type}
              operator={filter.operator}
              filterValues={filter.value}
              setOperator={(operator) => {
                setFilters((prev) =>
                  prev.map((f) => (f.id === filter.id ? { ...f, operator } : f))
                );
              }}
            />
            {filter.type === FilterType.CREATED_DATE ||
            filter.type === FilterType.UPDATED_DATE ||
            filter.type === FilterType.DUE_DATE ? (
              <FilterValueDateCombobox
                filterType={filter.type}
                filterValues={filter.value}
                setFilterValues={(filterValues) => {
                  setFilters((prev) =>
                    prev.map((f) =>
                      f.id === filter.id ? { ...f, value: filterValues } : f
                    )
                  );
                }}
              />
            ) : (
              <FilterValueCombobox
                filterType={filter.type}
                filterValues={filter.value}
                setFilterValues={(filterValues) => {
                  setFilters((prev) =>
                    prev.map((f) =>
                      f.id === filter.id ? { ...f, value: filterValues } : f
                    )
                  );
                }}
              />
            )}
            <Button
              variant="ghost"
              size="icon"
              onClick={() => {
                setFilters((prev) => prev.filter((f) => f.id !== filter.id));
              }}
              className="bg-slate-100 border border-slate-200 border-l-0 rounded-l-none rounded-r-md h-[26px] w-6 text-slate-500 hover:text-slate-900 hover:bg-slate-200 transition shrink-0 p-0"
            >
              <X className="size-3" />
            </Button>
          </div>
        ))}

      {/* Add Filter Button */}
      {availableFilterTypes.length > 0 && (
        <Popover open={addOpen} onOpenChange={setAddOpen}>
          <PopoverTrigger asChild>
            <Button
              variant="outline"
              size="sm"
              className="h-[26px] rounded-md border border-dashed border-slate-300 hover:border-slate-400 bg-white hover:bg-slate-50 text-slate-700 text-xs font-semibold gap-1 px-2.5 shadow-none"
            >
              <Plus className="size-3" />
              <span>Filter</span>
            </Button>
          </PopoverTrigger>
          <PopoverContent align="start" className="w-[190px] p-0 shadow-lg">
            <Command>
              <CommandInput placeholder="Filter by..." className="h-8 text-xs" />
              <CommandList>
                <CommandEmpty>No filters found.</CommandEmpty>
                <CommandGroup>
                  {availableFilterTypes.map((type) => (
                    <CommandItem
                      key={type}
                      value={type}
                      onSelect={() => addFilter(type)}
                      className="flex items-center gap-2 text-xs py-1.5 cursor-pointer"
                    >
                      <FilterIcon type={type} />
                      <span>{type}</span>
                    </CommandItem>
                  ))}
                </CommandGroup>
              </CommandList>
            </Command>
          </PopoverContent>
        </Popover>
      )}
    </div>
  );
}
