<template>
  <div class="list-container">
    <el-divider>资讯动态</el-divider>

    <vab-query-form>
      <vab-query-form-left-panel :span="12">
        <el-button icon="el-icon-plus" type="primary" @click="handleEdit">
          添加
        </el-button>
        <!-- <el-button icon="el-icon-delete" type="danger" @click="handleDelete">
          删除
        </el-button> -->
      </vab-query-form-left-panel>
      <vab-query-form-right-panel :span="12">
        <el-form
          ref="form"
          :model="queryForm.queryBean"
          :inline="true"
          @submit.native.prevent
        >
          <el-form-item>
            <el-input
              v-model.trim="queryForm.queryBean.title"
              placeholder="标题"
            />
          </el-form-item>
          <el-form-item>
            <el-input
              v-model.trim="queryForm.queryBean.publisherName"
              placeholder="编辑人"
            />
          </el-form-item>
          <el-form-item>
            <el-button
              icon="el-icon-search"
              type="primary"
              native-type="submit"
              @click="handleQuery"
            >
              查询
            </el-button>
          </el-form-item>
        </el-form>
      </vab-query-form-right-panel>
    </vab-query-form>
    <el-table
      ref="tableSort"
      v-loading="listLoading"
      :data="list"
      :element-loading-text="elementLoadingText"
      :height="height"
      @selection-change="setSelectRows"
    >
      <el-table-column
        show-overflow-tooltip
        prop="infoId"
        label="资讯ID"
        width="200"
      ></el-table-column>
      <el-table-column
        show-overflow-tooltip
        label="标题"
        prop="title"
      ></el-table-column>
      <!-- subTitle -->
      <el-table-column
        show-overflow-tooltip
        label="子标题"
        prop="subTitle"
      ></el-table-column>
      <el-table-column show-overflow-tooltip label="预览图">
        <template #default="{ row }">
          <el-image
            :preview-src-list="imageList"
            :src="transfer(row.imageUrl)"
          ></el-image>
        </template>
      </el-table-column>
      <el-table-column
        show-overflow-tooltip
        prop="browseCount"
        label="浏览量"
        width="100"
      ></el-table-column>
      <el-table-column
        show-overflow-tooltip
        label="发布人名称"
        prop="publisherName"
        width="120"
      ></el-table-column>
      <el-table-column
        show-overflow-tooltip
        label="发布人日期"
        prop="publishDate"
        width="200"
      ></el-table-column>
      <el-table-column show-overflow-tooltip label="操作" width="200">
        <template #default="{ row }">
          <el-button
            type="primary"
            icon="el-icon-edit"
            @click="handleEdit(row)"
          ></el-button>
          <el-button
            type="danger"
            icon="el-icon-delete"
            @click="handleDelete(row)"
          ></el-button>
          <!-- <el-button type="text" >删除</el-button> -->
        </template>
      </el-table-column>
    </el-table>
    <editor-form ref="edit" @fetch-data="fetchData"></editor-form>
    <el-pagination
      :background="background"
      :current-page="queryForm.pageNum"
      :layout="layout"
      :page-size="queryForm.pageSize"
      :total="total"
      @current-change="handleCurrentChange"
      @size-change="handleSizeChange"
    ></el-pagination>
  </div>
</template>
<script>
  import { getAllNews } from '@/api/new'
  import EditorForm from './components/EditorForm.vue'
  export default {
    name: 'List',
    components: { EditorForm },
    filters: {
      statusFilter(status) {
        const statusMap = {
          published: 'success',
          draft: 'gray',
          deleted: 'danger',
        }
        return statusMap[status]
      },
    },
    data() {
      return {
        imageList: [],
        imgShow: true,
        list: [],
        listLoading: true,
        layout: 'total, sizes, prev, pager, next, jumper',
        total: 0,
        background: true,
        selectRows: '',
        elementLoadingText: '正在加载...',
        queryForm: {
          pageNum: 1,
          pageSize: 10,
          queryBean: {
            roleId: '4',
          },
        },
      }
    },
    computed: {
      height() {
        return this.$baseTableHeight()
      },
    },
    computed: {
      transfer(id) {
        return function (id) {
          return 'https://note.zjut.club/file/download?fileId=' + id
        }
      },
    },
    created() {
      this.fetchData()
    },
    mounted() {},
    methods: {
      setSelectRows(val) {
        this.selectRows = val
      },
      // handleAdd() {
      //   this.$refs['edit'].showEdit()
      // },
      handleEdit(row) {
        console.log(row)
        if (row.infoId) {
          this.$refs['edit'].showEdit(row)
        } else {
          this.$refs['edit'].showEdit()
        }
      },
      handleDelete(row) {
        if (row.roleId) {
          this.$baseConfirm('你确定要删除当前项吗', null, async () => {
            const { msg } = await doDelete({ ids: row.id })
            this.$baseMessage(msg, 'success')
            this.fetchData()
          })
        } else {
          if (this.selectRows.length > 0) {
            const ids = this.selectRows.map((item) => item.id).join()
            this.$baseConfirm('你确定要删除选中项吗', null, async () => {
              const { msg } = await doDelete({ ids: ids })
              this.$baseMessage(msg, 'success')
              this.fetchData()
            })
          } else {
            this.$baseMessage('未选中任何行', 'error')
            return false
          }
        }
      },
      handleSizeChange(val) {
        this.queryForm.pageSize = val
        this.fetchData()
      },
      handleCurrentChange(val) {
        this.queryForm.pageNum = val
        this.fetchData()
      },
      handleQuery() {
        this.queryForm.pageNum = 1
        this.fetchData()
      },
      async fetchData() {
        this.listLoading = true
        console.log(this.queryForm)
        const { data } = await getAllNews(this.queryForm)
        const { body, totalSize } = data
        console.log(body.data)
        this.list = body.data
        // data.forEach((item, index) => {})
        this.total = totalSize
        this.$baseNotify('数据获取完毕！', '成功', 'success', 'top-right')
        setTimeout(() => {
          this.listLoading = false
        }, 500)
      },
    },
  }
</script>
