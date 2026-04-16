import React, { Fragment } from 'react'

import type { Page } from '@/payload-types'

import { ArchiveBlock } from '@/blocks/ArchiveBlock/Component'
import { CallToActionBlock } from '@/blocks/CallToAction/Component'
import { ContentBlock } from '@/blocks/Content/Component'
import { CtaSectionBlock } from '@/blocks/CtaSection/Component'
import { FormBlock } from '@/blocks/Form/Component'
import { MediaBlock } from '@/blocks/MediaBlock/Component'
import { ProcessStepsBlock } from '@/blocks/ProcessSteps/Component'
import { ServicePillarsBlock } from '@/blocks/ServicePillars/Component'
import { StatsBannerBlock } from '@/blocks/StatsBanner/Component'
import { TeamGridBlock } from '@/blocks/TeamGrid/Component'

const blockComponents = {
  archive: ArchiveBlock,
  content: ContentBlock,
  cta: CallToActionBlock,
  ctaSection: CtaSectionBlock,
  formBlock: FormBlock,
  mediaBlock: MediaBlock,
  processSteps: ProcessStepsBlock,
  servicePillars: ServicePillarsBlock,
  statsBanner: StatsBannerBlock,
  teamGrid: TeamGridBlock,
}

const fullWidthBlocks = new Set(['ctaSection', 'processSteps', 'servicePillars', 'statsBanner', 'teamGrid'])

export const RenderBlocks: React.FC<{
  blocks: Page['layout'][0][]
}> = (props) => {
  const { blocks } = props

  const hasBlocks = blocks && Array.isArray(blocks) && blocks.length > 0

  if (hasBlocks) {
    return (
      <Fragment>
        {blocks.map((block, index) => {
          const { blockType } = block

          if (blockType && blockType in blockComponents) {
            const Block = blockComponents[blockType]

            if (Block) {
              return (
                <div
                  className={fullWidthBlocks.has(blockType) ? 'scroll-reveal' : 'my-16 scroll-reveal'}
                  key={index}
                >
                  {/* @ts-expect-error there may be some mismatch between the expected types here */}
                  <Block {...block} disableInnerContainer />
                </div>
              )
            }
          }
          return null
        })}
      </Fragment>
    )
  }

  return null
}
