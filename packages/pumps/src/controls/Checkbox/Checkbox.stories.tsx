import type { CheckedState } from '@radix-ui/react-checkbox'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { useState } from 'react'

import { css } from '@msaspence/styled-system/css'

import { Label } from '../../display/Label.tsx'
import { StorybookExample } from '../../storybook/StorybookExample.tsx'
import { StorybookVariants } from '../../storybook/StorybookVariants.tsx'
import { Checkbox } from './Checkbox.tsx'

const meta = {
  component: Checkbox,
  title: 'Controls/Checkbox',
  parameters: {
    docs: {
      description: {
        component:
          'A control that allows the user to toggle between checked and not checked states. Supports indeterminate state for partial selections.',
      },
    },
  },
} satisfies Meta<typeof Checkbox>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: (args, storyContext) => {
    return (
      <StorybookExample storyContext={storyContext}>
        <div className={css({ display: 'flex', alignItems: 'center', gap: 2 })}>
          <Checkbox id="default-checkbox" {...args} />
          <Label htmlFor="default-checkbox">Accept terms and conditions</Label>
        </div>
      </StorybookExample>
    )
  },
}

export const Checked: Story = {
  args: { checked: true },
  render: (args, storyContext) => {
    return (
      <StorybookExample storyContext={storyContext}>
        <div className={css({ display: 'flex', alignItems: 'center', gap: 2 })}>
          <Checkbox id="checked-checkbox" {...args} />
          <Label htmlFor="checked-checkbox">I agree</Label>
        </div>
      </StorybookExample>
    )
  },
}

export const Indeterminate: Story = {
  args: { checked: 'indeterminate' },
  render: (args, storyContext) => {
    return (
      <StorybookExample
        notes="The indeterminate state is useful for parent checkboxes when some but not all child items are selected."
        storyContext={storyContext}
      >
        <div className={css({ display: 'flex', alignItems: 'center', gap: 2 })}>
          <Checkbox id="indeterminate-checkbox" {...args} />
          <Label htmlFor="indeterminate-checkbox">Select all</Label>
        </div>
      </StorybookExample>
    )
  },
}

export const Disabled: Story = {
  args: { disabled: true },
  render: (args, storyContext) => {
    return (
      <StorybookExample storyContext={storyContext}>
        <div
          className={css({ display: 'flex', flexDirection: 'column', gap: 3 })}
        >
          <div
            className={css({ display: 'flex', alignItems: 'center', gap: 2 })}
          >
            <Checkbox id="disabled-unchecked" {...args} />
            <Label htmlFor="disabled-unchecked">Disabled unchecked</Label>
          </div>
          <div
            className={css({ display: 'flex', alignItems: 'center', gap: 2 })}
          >
            <Checkbox id="disabled-checked" {...args} checked={true} />
            <Label htmlFor="disabled-checked">Disabled checked</Label>
          </div>
        </div>
      </StorybookExample>
    )
  },
}

export const Controlled: Story = {
  render: (args, storyContext) => {
    function ControlledExample() {
      const [checked, setChecked] = useState<CheckedState>(false)
      return (
        <>
          <div
            className={css({ display: 'flex', alignItems: 'center', gap: 2 })}
          >
            <Checkbox
              checked={checked}
              id="controlled-checkbox"
              onCheckedChange={setChecked}
              {...args}
            />
            <Label htmlFor="controlled-checkbox">Subscribe to newsletter</Label>
          </div>
          <div className={css({ marginTop: 4, fontSize: 'sm' })}>
            Current state: <code>{String(checked)}</code>
          </div>
          <div
            onClick={() =>
              setChecked((current) => {
                if (current === false) return true
                if (current === true) return 'indeterminate'
                return false
              })
            }
          >
            Next state
          </div>
        </>
      )
    }

    return (
      <StorybookExample
        code={`
function ControlledExample() {
  const [checked, setChecked] = useState(false)
  return (
    <div>
      <Checkbox
        id="controlled-checkbox"
        checked={checked}
        onCheckedChange={setChecked}
      />
      <Label htmlFor="controlled-checkbox">Subscribe to newsletter</Label>
      <div>Current state: {checked ? 'checked' : 'unchecked'}</div>
    </div>
  )
}
`}
        storyContext={storyContext}
      >
        <ControlledExample />
      </StorybookExample>
    )
  },
}

export const WithGroup: Story = {
  render: (args, storyContext) => {
    function GroupExample() {
      const [parent, setParent] = useState<CheckedState>('indeterminate')
      const [children, setChildren] = useState({
        option1: true,
        option2: false,
        option3: true,
      })

      function handleParentChange(checked: CheckedState) {
        if (checked === 'indeterminate') {
          return
        }
        setParent(checked)
        setChildren({ option1: checked, option2: checked, option3: checked })
      }

      function handleChildChange(key: keyof typeof children) {
        const newChildren = { ...children, [key]: !children[key] }
        setChildren(newChildren)

        const checkedCount = Object.values(newChildren).filter(Boolean).length
        if (checkedCount === 0) {
          setParent(false)
        } else if (checkedCount === Object.keys(newChildren).length) {
          setParent(true)
        } else {
          setParent('indeterminate')
        }
      }

      return (
        <div
          className={css({ display: 'flex', flexDirection: 'column', gap: 2 })}
        >
          <div
            className={css({ display: 'flex', alignItems: 'center', gap: 2 })}
          >
            <Checkbox
              checked={parent}
              id="parent-checkbox"
              onCheckedChange={handleParentChange}
              {...args}
            />
            <Label htmlFor="parent-checkbox">
              <strong>Select all</strong>
            </Label>
          </div>
          <div
            className={css({
              display: 'flex',
              flexDirection: 'column',
              marginLeft: 4,
              gap: 2,
            })}
          >
            <div
              className={css({ display: 'flex', alignItems: 'center', gap: 2 })}
            >
              <Checkbox
                checked={children.option1}
                id="option1"
                onCheckedChange={() => handleChildChange('option1')}
              />
              <Label htmlFor="option1">Option 1</Label>
            </div>
            <div
              className={css({ display: 'flex', alignItems: 'center', gap: 2 })}
            >
              <Checkbox
                checked={children.option2}
                id="option2"
                onCheckedChange={() => handleChildChange('option2')}
              />
              <Label htmlFor="option2">Option 2</Label>
            </div>
            <div
              className={css({ display: 'flex', alignItems: 'center', gap: 2 })}
            >
              <Checkbox
                checked={children.option3}
                id="option3"
                onCheckedChange={() => handleChildChange('option3')}
              />
              <Label htmlFor="option3">Option 3</Label>
            </div>
          </div>
        </div>
      )
    }

    return (
      <StorybookExample
        code={`
function GroupExample() {
  const [parent, setParent] = useState('indeterminate')
  const [children, setChildren] = useState({
    option1: true,
    option2: false,
    option3: true,
  })

  function handleParentChange(checked) {
    if (checked === 'indeterminate') return
    setParent(checked)
    setChildren({
      option1: checked,
      option2: checked,
      option3: checked,
    })
  }

  function handleChildChange(key) {
    const newChildren = { ...children, [key]: !children[key] }
    setChildren(newChildren)

    const checkedCount = Object.values(newChildren).filter(Boolean).length
    if (checkedCount === 0) {
      setParent(false)
    } else if (checkedCount === 3) {
      setParent(true)
    } else {
      setParent('indeterminate')
    }
  }

  return (
    <div>
      <Checkbox checked={parent} onCheckedChange={handleParentChange} />
      <Label>Select all</Label>
      <div>
        <Checkbox checked={children.option1} onCheckedChange={() => handleChildChange('option1')} />
        <Label>Option 1</Label>
        <Checkbox checked={children.option2} onCheckedChange={() => handleChildChange('option2')} />
        <Label>Option 2</Label>
        <Checkbox checked={children.option3} onCheckedChange={() => handleChildChange('option3')} />
        <Label>Option 3</Label>
      </div>
    </div>
  )
}
`}
        notes="Demonstrates a parent checkbox with indeterminate state based on child selections."
        storyContext={storyContext}
      >
        <GroupExample />
      </StorybookExample>
    )
  },
}

export const States: Story = {
  render: () => {
    return (
      <StorybookVariants
        render={(checked, variant) => {
          return (
            <div
              className={css({ display: 'flex', alignItems: 'center', gap: 2 })}
            >
              <Checkbox checked={checked} id={`state-${variant}`} />
              <Label htmlFor={`state-${variant}`}>{variant}</Label>
            </div>
          )
        }}
        variant="checked"
        variants={{
          Unchecked: false,
          Checked: true,
          Indeterminate: 'indeterminate',
        }}
      />
    )
  },
}
